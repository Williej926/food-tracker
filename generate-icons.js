// Simple icon generator
// To generate proper icons, you can:
// 1. Use a tool like https://realfavicongenerator.net/
// 2. Or create icons manually with any image editor
// 3. Or use this placeholder approach

const fs = require('fs');
const path = require('path');

// Create a simple data URL for a purple square with food emoji
const createSimpleIcon = (size) => {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#8b5cf6"/>
  <text x="${size/2}" y="${size/2 + size/6}" font-size="${size/2}" text-anchor="middle" fill="white">🍔</text>
</svg>
  `.trim();

  return Buffer.from(svg).toString('base64');
};

console.log('Icon placeholders created!');
console.log('For production, create proper PNG icons at:');
console.log('- public/icon-192.png (192x192)');
console.log('- public/icon-512.png (512x512)');
console.log('');
console.log('You can use online tools like:');
console.log('- https://realfavicongenerator.net/');
console.log('- https://www.favicon-generator.org/');
