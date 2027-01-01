// Simple script to create OG image using canvas
// Run: npm install canvas
// Then: node generate-og-image.js

const fs = require('fs');
const path = require('path');

// Try using sharp if available, otherwise create a placeholder
try {
  const sharp = require('sharp');
  
  const width = 1200;
  const height = 630;
  
  // Create SVG content
  const svgContent = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0a0a0a;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#1a1a1a;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="url(#bgGradient)"/>
      <rect x="0" y="0" width="8" height="${height}" fill="#D4AF37"/>
      
      <text x="100" y="120" font-family="Arial, sans-serif" font-size="48" font-weight="900" fill="#D4AF37">IDEOVATECH</text>
      <line x1="100" y1="145" x2="300" y2="145" stroke="#D4AF37" stroke-width="3"/>
      
      <text x="100" y="230" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="#FFFFFF">Pitch Decks &</text>
      <text x="100" y="310" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="#FFFFFF">Fundraising</text>
      <text x="100" y="390" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="#24C1ED">Advisory</text>
      
      <text x="100" y="460" font-family="Arial, sans-serif" font-size="24" fill="#CCCCCC">Pre-Seed & Seed Stage Startups</text>
      <text x="100" y="530" font-family="Arial, sans-serif" font-size="20" fill="#24C1ED" font-weight="bold">www.ideovatech.com</text>
      
      <circle cx="1050" cy="80" r="100" fill="#D4AF37" opacity="0.1"/>
      <circle cx="100" cy="550" r="120" fill="#24C1ED" opacity="0.05"/>
    </svg>
  `;
  
  sharp(Buffer.from(svgContent))
    .png()
    .toFile(path.join(__dirname, 'public', 'og-image.png'))
    .then(() => {
      console.log('✅ OG image created successfully: public/og-image.png');
    })
    .catch((err) => {
      console.error('❌ Error creating OG image:', err.message);
      process.exit(1);
    });
} catch (err) {
  console.log('⚠️  Sharp not installed. Install it with: npm install sharp');
  console.log('Creating fallback placeholder...');
  
  // Create a simple placeholder
  const placeholderPath = path.join(__dirname, 'public', 'og-image.txt');
  fs.writeFileSync(placeholderPath, `
OG Image Placeholder
===================

Please create a 1200x630px PNG image and save it as: public/og-image.png

Design specs:
- Dimensions: 1200x630px
- Format: PNG
- Background: Dark gradient (#0a0a0a to #1a1a1a)
- Include: IdeovaTech logo/brand
- Color: Gold accent (#D4AF37)
- Text: "Pitch Decks & Fundraising Advisory"
- Tagline: "Pre-Seed & Seed Stage Startups"

Tools to create:
- Figma: https://figma.com
- Canva: https://canva.com
- Adobe Express: https://express.adobe.com

Once created, replace this file with the actual PNG.
  `);
  
  console.log('✅ Placeholder created. Replace it with actual og-image.png');
}
