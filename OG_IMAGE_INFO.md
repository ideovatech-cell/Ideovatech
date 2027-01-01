# OG Image & Social Sharing Setup

## ✅ Completed

### OG Image Created
- **File**: `public/og-image.png`
- **Dimensions**: 1200x630px
- **Format**: PNG
- **File Size**: ~46KB
- **Features**:
  - Dark gradient background (#0a0a0a to #1a1a1a)
  - Gold accent bar (#D4AF37)
  - IdeovaTech branding
  - Main headline: "Pitch Decks & Fundraising Advisory"
  - Tagline: "Pre-Seed & Seed Stage Startups"
  - Website URL

### SEO & Social Configuration
✅ Open Graph (OG) metadata configured
✅ Twitter Card metadata configured
✅ Canonical URLs set
✅ OG image properly linked in all pages

## How It Works

When you share the website URL on social media:

1. **Facebook** reads the OG meta tags
2. **Twitter** reads the Twitter Card meta tags
3. **LinkedIn** reads the OG metadata
4. **WhatsApp/Telegram** uses OG image and title

The preview card will now show:
- 📸 **OG Image**: `public/og-image.png` (1200x630px)
- 📝 **Title**: Page-specific title
- 📄 **Description**: Page-specific description
- 🔗 **URL**: Actual page URL

## Current Setup

All pages have proper OG metadata:

### Home Page (/)
- Title: "IdeovaTech | Pitch Decks, Websites, UI/UX & Branding for Startups"
- Description: "Professional pitch deck design, fundraising advisory, website development, and UI/UX for Pre-Seed and Seed startups."
- Image: `/og-image.png`

### SaaS Page (/saas)
- Title: "SaaS Pitch Deck Design & Fundraising Advisory | IdeovaTech"
- Description: "Expert SaaS pitch deck design, financial modeling, and fundraising advisory for Pre-Seed and Seed startups."
- Image: `/og-image.png`

### HealthTech Page (/healthtech)
- Title: "HealthTech & BioTech Pitch Deck Design | IdeovaTech"
- Description: "Expert HealthTech and BioTech pitch deck design, FDA roadmap guidance, and fundraising advisory."
- Image: `/og-image.png`

### FinTech Page (/fintech)
- Title: "FinTech Pitch Deck Design & Fundraising Advisory | IdeovaTech"
- Description: "Expert FinTech pitch deck design, compliance strategy, GTV modeling, and fundraising advisory."
- Image: `/og-image.png`

### Verticals Page (/verticals)
- Title: "Industry Specializations | Pre-Seed & Seed Advisory | IdeovaTech"
- Description: "Explore IdeovaTech's specialized pitch deck and fundraising advisory for vertical startups."
- Image: `/og-image.png`

## Testing Social Sharing

### Facebook Sharing Debugger
1. Go to: https://developers.facebook.com/tools/debug
2. Enter: `https://ideovatech.com`
3. Verify the preview shows:
   - Correct title
   - Correct description
   - OG image displays
   - No warnings

### Twitter Card Validator
1. Go to: https://cards-dev.twitter.com/validator
2. Enter: `https://ideovatech.com`
3. Verify:
   - twitter:card shows as "summary_large_image"
   - Image displays correctly
   - Text is readable

### LinkedIn Preview
1. On LinkedIn, share a link to any page
2. Wait for preview to load
3. Verify:
   - Title appears
   - Description shows
   - Image displays

## Files Created/Modified

### Created:
- ✅ `public/og-image.png` - Main OG image (46KB)
- ✅ `public/og-image.svg` - SVG source (for future edits)
- ✅ `generate-og-image.py` - Python script for regeneration
- ✅ `generate-og-image.js` - Node.js alternative
- ✅ `public/og-image-create.html` - Browser-based generator
- ✅ `OG_IMAGE_INFO.md` - This file

### Modified:
- ✅ `src/lib/seo.ts` - OG metadata configuration
- ✅ `src/app/layout.tsx` - Root layout with Organization schema
- ✅ `src/app/page.tsx` - Home page metadata
- ✅ `src/app/saas/page.tsx` - SaaS page metadata
- ✅ `src/app/healthtech/page.tsx` - HealthTech metadata
- ✅ `src/app/fintech/page.tsx` - FinTech metadata
- ✅ `src/app/verticals/page.tsx` - Verticals metadata
- ✅ `src/components/layout/Footer.tsx` - Fixed external link handling

## Customizing the OG Image

If you want to customize the OG image further:

### Option 1: Use the Python Script
```bash
python generate-og-image.py
```
Edit the script to change colors, text, or layout.

### Option 2: Use the Browser Generator
1. Open `public/og-image-create.html` in your browser
2. Edit the JavaScript to change design
3. Click "Generate & Download"
4. Save as `public/og-image.png`

### Option 3: Use Design Tools
1. **Figma**: Create a 1200x630px design
2. **Canva**: Use OG Image template
3. **Adobe Express**: Quick design tool
4. Export as PNG and save to `public/og-image.png`

## Regenerate OG Image

If you make changes to the design, regenerate:

```bash
# Using Python
python generate-og-image.py

# Or manually edit SVG
# Then convert with:
convert public/og-image.svg public/og-image.png
```

## Common Issues & Solutions

### Preview not updating
- **Issue**: Still seeing old image on social media
- **Solution**: 
  1. Wait 24-48 hours (platforms cache)
  2. Use Facebook Debugger to refresh
  3. Clear browser cache

### Image not displaying
- **Issue**: OG image shows as broken
- **Solution**:
  1. Verify `public/og-image.png` exists
  2. Check file is exactly 1200x630px
  3. Rebuild: `npm run build`
  4. Test with: https://validator.schema.org

### Text too small
- **Issue**: Text unreadable in preview
- **Solution**: Use larger font sizes or shorter text

### Colors look wrong
- **Issue**: Colors different than expected
- **Solution**: 
  1. Social platforms may adjust colors
  2. Use RGB values instead of hex
  3. Test in Facebook Debugger first

## Next Steps

1. ✅ OG image created
2. ✅ Metadata configured
3. ✅ Build successful
4. **TODO**: Test sharing on each platform:
   - Share on Facebook
   - Tweet the link
   - Share on LinkedIn
   - Send on WhatsApp

## Resources

- [Open Graph Documentation](https://ogp.me/)
- [Twitter Card Documentation](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
- [Facebook Share Dialog](https://developers.facebook.com/docs/sharing/web)
- [LinkedIn Sharing](https://www.linkedin.com/help/linkedin/answer/46687)

## Support

If the OG image still isn't showing properly:

1. Check the HTML source:
   - Right-click → View Page Source
   - Look for `og:image` meta tag
   - Verify path is correct

2. Test URLs:
   - Facebook: https://developers.facebook.com/tools/debug
   - Twitter: https://cards-dev.twitter.com/validator
   - Schema: https://validator.schema.org

3. Common fixes:
   - Clear browser cache
   - Try different browser
   - Wait 24 hours for platforms to re-cache
   - Use URL with full domain: `https://ideovatech.com/og-image.png`
