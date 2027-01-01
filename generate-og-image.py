#!/usr/bin/env python3
"""
Generate OG image for IdeovaTech
Run: python generate-og-image.py
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_og_image():
    # Image dimensions
    width, height = 1200, 630
    
    # Create image with gradient background
    img = Image.new('RGB', (width, height), color='#0a0a0a')
    draw = ImageDraw.Draw(img, 'RGBA')
    
    # Create gradient background
    for y in range(height):
        # Gradient from #0a0a0a to #1a1a1a
        r = int(0x0a + (0x1a - 0x0a) * (y / height))
        g = int(0x0a + (0x1a - 0x0a) * (y / height))
        b = int(0x0a + (0x1a - 0x0a) * (y / height))
        draw.line([(0, y), (width, y)], fill=(r, g, b))
    
    # Left accent bar
    draw.rectangle([0, 0, 8, height], fill='#D4AF37')
    
    # Try to use system fonts, fallback to default
    try:
        title_font = ImageFont.truetype("arial.ttf", 56)
        heading_font = ImageFont.truetype("arial.ttf", 80)
        subtitle_font = ImageFont.truetype("arial.ttf", 28)
        text_font = ImageFont.truetype("arial.ttf", 24)
    except:
        title_font = ImageFont.load_default()
        heading_font = ImageFont.load_default()
        subtitle_font = ImageFont.load_default()
        text_font = ImageFont.load_default()
    
    # Brand name
    draw.text((100, 80), "IDEOVATECH", fill='#D4AF37', font=title_font)
    
    # Line
    draw.rectangle([100, 150, 300, 160], fill='#D4AF37')
    
    # Main headline
    draw.text((100, 190), "Pitch Decks &", fill='#FFFFFF', font=heading_font)
    draw.text((100, 280), "Fundraising", fill='#FFFFFF', font=heading_font)
    draw.text((100, 370), "Advisory", fill='#24C1ED', font=heading_font)
    
    # Tagline
    draw.text((100, 460), "Pre-Seed & Seed Stage Startups", fill='#CCCCCC', font=subtitle_font)
    
    # Website
    draw.text((100, 520), "www.ideovatech.com", fill='#24C1ED', font=text_font)
    
    # Decorative circles
    draw.ellipse([1000, 30, 1180, 210], outline='#D4AF37', width=2)
    draw.ellipse([50, 520, 210, 630], outline='#24C1ED', width=1)
    
    # Save image
    output_path = os.path.join(os.path.dirname(__file__), 'public', 'og-image.png')
    img.save(output_path, 'PNG', quality=95)
    
    print(f"✅ OG image created successfully!")
    print(f"📁 Location: {output_path}")
    print(f"📏 Dimensions: {width}x{height}px")

if __name__ == '__main__':
    try:
        create_og_image()
    except Exception as e:
        print(f"❌ Error creating OG image: {e}")
        print("\nManual Alternative:")
        print("1. Open public/og-image-create.html in your browser")
        print("2. Click 'Generate & Download'")
        print("3. Save the downloaded image as public/og-image.png")
