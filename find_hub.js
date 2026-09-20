const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\admin\\.gemini\\antigravity\\brain\\8a027a04-a677-4dde-b26b-9a5d02fbd6df\\.system_generated\\steps\\431\\content.md', 'utf8');

// Find all occurrences of "_m" function definitions or usages
const matches = [...content.matchAll(/function _m\s*\([\s\S]*?\{[\s\S]*?\}/g)];
if (matches.length > 0) {
  console.log("Found function _m:");
  console.log(matches[0][0]);
} else {
  // Let's search for "subsidiary-card" text context
  const subIdx = content.indexOf('subsidiary-card');
  if (subIdx !== -1) {
    console.log("Found subsidiary-card context:");
    console.log(content.slice(Math.max(0, subIdx - 200), subIdx + 1200));
  } else {
    console.log("Nothing found.");
  }
}
