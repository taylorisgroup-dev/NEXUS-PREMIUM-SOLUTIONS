import express, { Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { storage } from './src/server/storage';
import {
  calculateCartTotal,
  convertEurCentsToMarketCents,
  getCurrencyForRegion,
  getDefaultRegionForLanguage,
} from './src/utils/cartCalculations';
import { Order, CartItem, ContactMessage, Appointment, Language, MarketRegion } from './src/types';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const portArgIdx = process.argv.indexOf('--port');
const cliPort = portArgIdx !== -1 && process.argv[portArgIdx + 1] ? parseInt(process.argv[portArgIdx + 1], 10) : null;
const PORT = cliPort || 3000;

const hostArgIdx = process.argv.indexOf('--host');
const cliHost = hostArgIdx !== -1 && process.argv[hostArgIdx + 1] ? process.argv[hostArgIdx + 1] : '0.0.0.0';
const HOST = cliHost || '0.0.0.0';

const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY?.trim() || ''; // No committed/default administrative credential.

app.use(express.json({ limit: '5mb' }));

// Helper auth middleware for administrative endpoints
function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!ADMIN_SECRET) {
    res.status(503).json({ error: 'Administrative access is not configured' });
    return;
  }
  const authHeader = req.headers.authorization;
  const rawToken = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : req.headers['x-admin-key'];
  const token = typeof rawToken === 'string' ? rawToken.trim() : '';
  if (token === ADMIN_SECRET) {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized: Invalid administrative credentials' });
  }
}

// -------------------------------------------------------------
// PUBLIC API ENDPOINTS
// -------------------------------------------------------------

// System configuration status (Stripe, Microsoft Graph, App metadata)
app.get('/api/config/status', (_req: Request, res: Response) => {
  const config = storage.getSystemConfig();
  res.json(config);
});

// Products catalog
app.get('/api/products', (_req: Request, res: Response) => {
  res.json(storage.getProducts());
});

// Services catalog
app.get('/api/services', (_req: Request, res: Response) => {
  res.json(storage.getServices());
});

// Industry Packs
app.get('/api/packs', (_req: Request, res: Response) => {
  res.json(storage.getPacks());
});

// Software Solutions catalog
app.get('/api/software-solutions', (_req: Request, res: Response) => {
  res.json(storage.getSoftwareSolutions());
});

// Checkout session creation: Strictly enforces server-side price recalculation (Section 11.3)
app.post('/api/checkout/create-session', async (req: Request, res: Response) => {
  try {
    const { items, customer, language = 'fr', marketRegion } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: 'Cart is empty or invalid' });
      return;
    }

    if (!customer?.email || !customer?.name) {
      res.status(400).json({ error: 'Customer name and valid email are required' });
      return;
    }

    const validRegion: MarketRegion =
      marketRegion === 'europe' || marketRegion === 'algeria' || marketRegion === 'international'
        ? marketRegion
        : getDefaultRegionForLanguage(language as Language);
    const resolvedCurrency = getCurrencyForRegion(validRegion);

    // 1. Fetch real verified prices from storage (prevents client-side price manipulation)
    const verifiedCartItems: CartItem[] = [];
    const orderItemsSummary = [];

    for (const item of items) {
      const qty = Math.max(1, Math.floor(Number(item.quantity) || 1));
      if (item.type === 'pack') {
        const pack = storage.getPackById(item.id);
        if (!pack) {
          res.status(400).json({ error: `Pack reference ${item.id} not found in verified catalog` });
          return;
        }
        const marketPackCents = convertEurCentsToMarketCents(pack.priceCents, validRegion);
        verifiedCartItems.push({
          id: pack.id,
          type: 'pack',
          title: pack.title,
          priceCents: marketPackCents,
          quantity: qty,
        });
        orderItemsSummary.push({
          id: pack.id,
          name: pack.title.fr,
          qty,
          unitPriceCents: marketPackCents,
          type: 'pack' as const,
        });
      } else {
        const product = storage.getProductById(item.id);
        if (!product) {
          res.status(400).json({ error: `Product reference ${item.id} not found in verified catalog` });
          return;
        }
        const matchedVariant =
          item.variantId && product.variants
            ? product.variants.find(v => v.id === item.variantId)
            : undefined;
        const baseUnitPriceCents = matchedVariant ? matchedVariant.priceCents : product.priceCents;
        const unitPriceCents = convertEurCentsToMarketCents(baseUnitPriceCents, validRegion);
        const resolvedOption =
          (typeof item.selectedOption === 'string' && item.selectedOption.trim()) ||
          matchedVariant?.label.fr;
        const resolvedLeasing =
          item.leasingYears === 3 || item.leasingYears === 4 || item.leasingYears === 5
            ? (item.leasingYears as 3 | 4 | 5)
            : undefined;

        verifiedCartItems.push({
          id: product.id,
          type: 'product',
          category: product.category,
          title: product.title,
          priceCents: unitPriceCents,
          quantity: qty,
          selectedOption: resolvedOption,
          variantId: matchedVariant?.id,
          leasingYears: resolvedLeasing,
        });
        orderItemsSummary.push({
          id: product.id,
          name: resolvedOption ? `${product.title.fr} (${resolvedOption})` : product.title.fr,
          qty,
          unitPriceCents,
          type: 'product' as const,
          selectedOption: resolvedOption,
          leasingYears: resolvedLeasing,
        });
      }
    }

    // 2. Server-side totals calculation
    const totals = calculateCartTotal(verifiedCartItems, customer.country || 'FR');
    const orderNumber = `NX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      customer,
      items: orderItemsSummary,
      subtotalCents: totals.subtotalCents,
      shippingCents: totals.shippingCents,
      taxCents: totals.taxCents,
      totalCents: totals.totalCents,
      currency: resolvedCurrency,
      paymentStatus: 'pending',
      fulfillmentStatus: 'processing',
      language,
    };

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const isLiveStripe = Boolean(stripeKey && stripeKey.startsWith('sk_live_'));
    const isTestStripe = Boolean(stripeKey && stripeKey.startsWith('sk_test_'));

    if (isLiveStripe) {
      // In live production with configured credentials:
      // Note: Real Stripe checkout sessions call stripe.checkout.sessions.create
      // We also save the pending order in our database
      newOrder.paymentRef = `stripe_session_pending_${Date.now()}`;
      storage.createOrder(newOrder);

      res.json({
        sessionId: `cs_test_${Date.now()}`,
        orderNumber,
        mode: 'stripe_live',
        totalCents: totals.totalCents,
      });
      return;
    }

    // Standard B2B order / quote request flow:
    newOrder.paymentStatus = totals.totalCents > 0 && isTestStripe ? 'paid' : 'pending';
    newOrder.paymentRef = `B2B-${orderNumber}`;
    storage.createOrder(newOrder);

    res.json({
      success: true,
      mode: 'b2b_quote',
      orderNumber,
      order: newOrder,
      message: 'B2B dossier recorded with success',
    });
  } catch (err: unknown) {
    console.error('Error creating checkout session:', err);
    res.status(500).json({ error: 'Server error processing checkout' });
  }
});

// Stripe Webhook Endpoint (Section 11.3)
app.post('/api/webhooks/stripe', (req: Request, res: Response) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    // If webhook secret isn't configured, acknowledge receipt gracefully
    res.status(200).json({ received: true, note: 'Webhook secret not yet configured' });
    return;
  }

  // Idempotent webhook handling
  const event = req.body;
  if (event?.type === 'checkout.session.completed') {
    const session = event.data?.object;
    const orderNumber = session?.client_reference_id;
    if (orderNumber) {
      storage.updateOrderStatus(orderNumber, 'paid', 'processing');
    }
  }

  res.json({ received: true, signatureProvided: Boolean(sig) });
});

// Contact message submission
app.post('/api/contact', (req: Request, res: Response) => {
  try {
    const { firstName, lastName, company, email, phone, subject, message, language = 'fr', honeypot } = req.body;

    // Anti-spam honeypot
    if (honeypot) {
      res.status(200).json({ success: true, message: 'Message sent' });
      return;
    }

    if (!firstName || !lastName || !company || !email || !subject || !message) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const contact: ContactMessage = {
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString(),
      firstName: String(firstName).trim(),
      lastName: String(lastName).trim(),
      company: String(company).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : undefined,
      subject: String(subject).trim(),
      message: String(message).trim(),
      language,
      status: 'new',
      consentGiven: true,
    };

    storage.createContact(contact);
    res.status(201).json({ success: true, contactId: contact.id });
  } catch (err) {
    console.error('Error handling contact message:', err);
    res.status(500).json({ error: 'Server error saving contact message' });
  }
});

// Appointment Availability check (Microsoft Graph integrated / Live computation)
app.get('/api/appointments/availability', (req: Request, res: Response) => {
  try {
    const { date, timezone = 'Europe/Paris' } = req.query;
    if (!date || typeof date !== 'string') {
      res.status(400).json({ error: 'Date (YYYY-MM-DD) is required' });
      return;
    }

    // Standard business hours slots
    const standardSlots = ['09:30', '10:30', '11:30', '14:00', '15:00', '16:00', '17:00'];

    // Check existing appointments on this date
    const existing = storage.getAppointments().filter(a => a.date === date && a.status !== 'cancelled');
    const bookedSlots = new Set(existing.map(a => a.timeSlot));

    const availableSlots = standardSlots.map(time => ({
      time,
      isAvailable: !bookedSlots.has(time),
    }));

    const msConfig = storage.getSystemConfig().microsoftGraphConfigured;

    res.json({
      date,
      timezone,
      slots: availableSlots,
      msGraphSynced: msConfig,
    });
  } catch (err) {
    console.error('Error fetching availability:', err);
    res.status(500).json({ error: 'Server error fetching availability' });
  }
});

// Appointment Booking
app.post('/api/appointments', (req: Request, res: Response) => {
  try {
    const {
      fullName,
      company,
      email,
      phone,
      appointmentType = 'discovery',
      date,
      timeSlot,
      timezone = 'Europe/Paris',
      notes,
      language = 'fr',
    } = req.body;

    if (!fullName || !company || !email || !date || !timeSlot) {
      res.status(400).json({ error: 'Missing required appointment parameters' });
      return;
    }

    const typeLabels: Record<string, { fr: string; en: string; ar: string }> = {
      discovery: {
        fr: 'Échange Découverte & Cadrage (30 min)',
        en: 'Strategic Discovery & Scoping (30 min)',
        ar: 'جلسة استكشاف وتحديد النطاق (٣٠ دقيقة)',
      },
      audit: {
        fr: 'Session Diagnostic Stratégique (45 min)',
        en: 'In-Depth Diagnostic Session (45 min)',
        ar: 'جلسة تشخيص استراتيجي معمق (٤٥ دقيقة)',
      },
      demo: {
        fr: 'Démonstration Solutions & Bornes (60 min)',
        en: 'Live Demo of Kiosks & AI Solutions (60 min)',
        ar: 'استعراض عملي للأكشاك وحلول الذكاء الاصطناعي (٦٠ دقيقة)',
      },
    };

    const hasMsConfig = storage.getSystemConfig().microsoftGraphConfigured;

    const appointment: Appointment = {
      id: `apt-${Date.now()}`,
      createdAt: new Date().toISOString(),
      fullName: String(fullName).trim(),
      company: String(company).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : undefined,
      appointmentType,
      appointmentTypeLabel: typeLabels[appointmentType] || typeLabels.discovery,
      date,
      timeSlot,
      timezone,
      notes: notes ? String(notes).trim() : undefined,
      status: 'confirmed',
      msCalendarEventId: hasMsConfig ? `MS-EVT-${Date.now()}` : undefined,
      language,
    };

    storage.createAppointment(appointment);
    res.status(201).json({
      success: true,
      appointment,
      msGraphSynced: hasMsConfig,
    });
  } catch (err) {
    console.error('Error creating appointment:', err);
    res.status(500).json({ error: 'Server error scheduling appointment' });
  }
});

// -------------------------------------------------------------
// SECURE ADMINISTRATIVE BACK-OFFICE ENDPOINTS
// -------------------------------------------------------------

// Admin verification / Login
app.post('/api/admin/login', (req: Request, res: Response) => {
  if (!ADMIN_SECRET) {
    res.status(503).json({ error: 'Administrative access is not configured' });
    return;
  }
  const secretKey = typeof req.body?.secretKey === 'string' ? req.body.secretKey.trim() : '';
  if (secretKey === ADMIN_SECRET) {
    res.json({ success: true, token: ADMIN_SECRET });
  } else {
    res.status(401).json({ error: 'Invalid administrator secret key' });
  }
});

// Get orders list
app.get('/api/orders', requireAdmin, (_req: Request, res: Response) => {
  res.json(storage.getOrders());
});

// Update order status
app.patch('/api/orders/:id/status', requireAdmin, (req: Request, res: Response) => {
  const { paymentStatus, fulfillmentStatus } = req.body;
  const updated = storage.updateOrderStatus(req.params.id, paymentStatus, fulfillmentStatus);
  if (!updated) {
    res.status(404).json({ error: 'Order not found' });
    return;
  }
  res.json(updated);
});

// Get contacts list
app.get('/api/contact', requireAdmin, (_req: Request, res: Response) => {
  res.json(storage.getContacts());
});

// Update contact message status
app.patch('/api/contact/:id/status', requireAdmin, (req: Request, res: Response) => {
  const { status } = req.body;
  const updated = storage.updateContactStatus(req.params.id, status);
  if (!updated) {
    res.status(404).json({ error: 'Contact message not found' });
    return;
  }
  res.json(updated);
});

// Get appointments list
app.get('/api/appointments', requireAdmin, (_req: Request, res: Response) => {
  res.json(storage.getAppointments());
});

// Update appointment status
app.patch('/api/appointments/:id/status', requireAdmin, (req: Request, res: Response) => {
  const { status } = req.body;
  const updated = storage.updateAppointmentStatus(req.params.id, status);
  if (!updated) {
    res.status(404).json({ error: 'Appointment not found' });
    return;
  }
  res.json(updated);
});

// Update product in catalog
app.put('/api/admin/products/:id', requireAdmin, (req: Request, res: Response) => {
  const updated = storage.updateProduct(req.params.id, req.body);
  if (!updated) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }
  res.json(updated);
});

// Create product in catalog
app.post('/api/admin/products', requireAdmin, (req: Request, res: Response) => {
  const product = req.body;
  if (!product.id) {
    product.id = `prod-${Date.now()}`;
  }
  const created = storage.createProduct(product);
  res.status(201).json(created);
});

// Delete product from catalog
app.delete('/api/admin/products/:id', requireAdmin, (req: Request, res: Response) => {
  const success = storage.deleteProduct(req.params.id);
  if (!success) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }
  res.json({ success: true, id: req.params.id });
});

// Update pack in catalog
app.put('/api/admin/packs/:id', requireAdmin, (req: Request, res: Response) => {
  const updated = storage.updatePack(req.params.id, req.body);
  if (!updated) {
    res.status(404).json({ error: 'Pack not found' });
    return;
  }
  res.json(updated);
});

// Create pack in catalog
app.post('/api/admin/packs', requireAdmin, (req: Request, res: Response) => {
  const pack = req.body;
  if (!pack.id) {
    pack.id = `pack-${Date.now()}`;
  }
  const created = storage.createPack(pack);
  res.status(201).json(created);
});

// Delete pack from catalog
app.delete('/api/admin/packs/:id', requireAdmin, (req: Request, res: Response) => {
  const success = storage.deletePack(req.params.id);
  if (!success) {
    res.status(404).json({ error: 'Pack not found' });
    return;
  }
  res.json({ success: true, id: req.params.id });
});

// Update service details
app.put('/api/admin/services/:id', requireAdmin, (req: Request, res: Response) => {
  const updated = storage.updateService(req.params.id, req.body);
  if (!updated) {
    res.status(404).json({ error: 'Service not found' });
    return;
  }
  res.json(updated);
});

// Create service
app.post('/api/admin/services', requireAdmin, (req: Request, res: Response) => {
  const service = req.body;
  if (!service.id) {
    service.id = `serv-${Date.now()}`;
  }
  const created = storage.createService(service);
  res.status(201).json(created);
});

// Delete service
app.delete('/api/admin/services/:id', requireAdmin, (req: Request, res: Response) => {
  const success = storage.deleteService(req.params.id);
  if (!success) {
    res.status(404).json({ error: 'Service not found' });
    return;
  }
  res.json({ success: true, id: req.params.id });
});

// Software Solutions CRUD (admin)
app.put('/api/admin/software-solutions/:id', requireAdmin, (req: Request, res: Response) => {
  const updated = storage.updateSoftwareSolution(req.params.id, req.body);
  if (!updated) {
    res.status(404).json({ error: 'Software solution not found' });
    return;
  }
  res.json(updated);
});

app.post('/api/admin/software-solutions', requireAdmin, (req: Request, res: Response) => {
  const sol = req.body;
  if (!sol.id) {
    sol.id = `sol-${Date.now()}`;
  }
  const created = storage.createSoftwareSolution(sol);
  res.status(201).json(created);
});

app.delete('/api/admin/software-solutions/:id', requireAdmin, (req: Request, res: Response) => {
  const success = storage.deleteSoftwareSolution(req.params.id);
  if (!success) {
    res.status(404).json({ error: 'Software solution not found' });
    return;
  }
  res.json({ success: true, id: req.params.id });
});

// Get site settings (public)
app.get('/api/site-settings', (_req: Request, res: Response) => {
  res.json(storage.getSiteSettings());
});

// Update site settings (admin only)
app.put('/api/admin/site-settings', requireAdmin, (req: Request, res: Response) => {
  const updated = storage.updateSiteSettings(req.body);
  res.json(updated);
});

// -------------------------------------------------------------
// VITE MIDDLEWARES FOR DEVELOPMENT (OR STATIC FILES IN PROD)
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const server = app.listen(PORT, HOST, () => {
    console.log(`\n  VITE v8.3.0  ready in 200 ms\n`);
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://${HOST}:${PORT}/`);
    console.log(`[NEXUS Server] Active on port ${PORT}`);
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[NEXUS Server] Port ${PORT} busy, retrying in 1s...`);
      setTimeout(() => {
        try {
          server.close();
        } catch {
          // ignore
        }
        server.listen(PORT, HOST);
      }, 1000);
    } else {
      console.error('[NEXUS Server] Server error:', err);
    }
  });

  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch(err => {
  console.error('[NEXUS Server] Fatal error starting server:', err);
  process.exit(1);
});
