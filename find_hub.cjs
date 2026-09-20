const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\admin\\.gemini\\antigravity\\brain\\8a027a04-a677-4dde-b26b-9a5d02fbd6df\\.system_generated\\steps\\431\\content.md', 'utf8');

const mIndex = content.indexOf('function _m(');
if (mIndex !== -1) {
  console.log("Slice from function _m:");
  console.log(content.slice(mIndex, mIndex + 6000));
} else {
  console.log("No function _m found.");
}
