# Firestore Security Specification — NEXUS Premium Solutions

## 1. Data Invariants
1. Global public catalog collections (`site_settings`, `products`, `packs`, `services`, `smart_apps`, `software_solutions`) contain zero personal customer PII and can ONLY be created, updated, or deleted by verified administrators (`isAdmin()`).
2. `security_products` only exposes sanitized equipment records with `status == 'publie'` and strictly excludes supplier names, purchase prices, direct costs, and margins.
3. `security_catalog_internal` stores confidential purchasing prices, supplier references, and gross margins — NEVER readable by non-admin clients (`isAdmin()` only).
4. Media library assets (`media_assets`) store metadata and asset URLs for uploaded photos, videos, audio tracks, and documents. Single items may be resolved by valid ID; listing, creating, updating, and deleting media library entries are strictly restricted to verified administrators (`isAdmin()`).
5. Private customer collections (`contacts`, `appointments`, `orders`, `security_studies`, `retech_requests`, `equipment_inquiries`, `tradein_requests`) contain PII (`email`, `phone`, `address`) and NEVER permit public `get` or `list`. Public clients may only perform strictly validated `create` operations with `createdAt == request.time` and fixed initial statuses (`new`, `confirmed`, `pending`/`processing`).
6. Every single document ID variable must match `^[a-zA-Z0-9_\-]+$` and `.size() <= 128`.
7. Every string field, array, and override map is strictly bounded with `.size() <= MAX` and no shadow keys are permitted (`hasOnly`).

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/site_settings/main` (hijacking hero headline, ambient audio, UI overrides, or logo).
2. Unverified Google account (`email_verified: false`, email: `nlsynergiegroup@gmail.com`) writing to `/products/p1` or `/media_assets/m1`.
3. Public visitor trying to `list` or `get` `/contacts/{id}`, `/orders/{id}`, `/appointments/{id}`, `/security_studies/{id}`, `/retech_requests/{id}`, `/equipment_inquiries/{id}`, `/tradein_requests/{id}`, or `/security_catalog_internal/{id}` (PII / supplier / margin leak).
4. Public visitor trying to read an unpublished `/security_products/{id}` where `status != 'publie'`.
5. Admin attempting to write financial fields (`purchasePriceExclVatCents`, `grossMarginCents`) into public `/security_products/{id}` (blocked by `hasOnly`).
6. Unauthenticated user adding a forged document into `/admins/{uid}`.
7. Contact or Security Study submission with shadow privilege field (`status: "replied"` or `"quoted"` or `isAdmin: true`).
8. Contact or Security Study submission with client-forged `createdAt` timestamp instead of `request.time`.
9. Oversized ID poisoning (`/products/aaaaa...1500chars`).
10. Order creation attempting to inject `paymentStatus: "paid"` directly from an unauthenticated browser.
11. Unauthenticated `list`, `create`, `update`, or `delete` on `/media_assets/{mediaId}`.
12. Oversized `sectionVisuals` (> 100 keys) or `uiOverrides` (> 1000 keys per language) DoS payload on `/site_settings/main`.
