# Google Search Console Setup Guide

## Overview
This guide will help you set up Google Search Console (GSC) for your therapy website to monitor search performance and ensure proper indexing.

## Step 1: Verify Domain Ownership

### Method 1: HTML Meta Tag (Recommended)
1. Go to [Google Search Console](https://search.google.com/search-console)
2. Click "Add Property" and select "URL prefix"
3. Enter your domain: `https://ahycc.com`
4. Choose "HTML tag" verification method
5. Copy the verification code (looks like: `google-site-verification="ABC123..."`)
6. Replace `YOUR_VERIFICATION_CODE_HERE` in `src/pages/_document.tsx` with your actual code
7. Deploy your website
8. Return to GSC and click "Verify"

### Method 2: DNS Verification (Alternative)
1. In GSC, choose "Domain name provider" verification
2. Add the provided TXT record to your domain's DNS settings
3. Wait for DNS propagation (up to 24 hours)
4. Click "Verify" in GSC

## Step 2: Submit Your Sitemap

1. Once verified, go to "Sitemaps" in the left sidebar
2. Enter: `sitemap.xml`
3. Click "Submit"
4. Your sitemap is automatically generated at: `https://ahycc.com/sitemap.xml`

## Step 3: Request Indexing for Key Pages

Submit these priority pages for immediate indexing:

1. **Homepage**: `https://ahycc.com/`
2. **About Page**: `https://ahycc.com/about`
3. **Services**: `https://ahycc.com/services`
4. **Contact**: `https://ahycc.com/contact`
5. **FAQ**: `https://ahycc.com/faq`

### How to Request Indexing:
1. Go to "URL Inspection" in GSC
2. Enter the full URL
3. Click "Request Indexing"
4. Repeat for each priority page

## Step 4: Monitor Performance

### Key Metrics to Track:
- **Coverage**: Ensure all pages are indexed
- **Performance**: Monitor clicks, impressions, CTR
- **Mobile Usability**: Check for mobile issues
- **Core Web Vitals**: Monitor page speed metrics

### Important Local SEO Queries to Monitor:
- "therapist Grand Blanc MI"
- "mental health counselor near me"
- "depression therapy Grand Blanc"
- "anxiety treatment Michigan"
- "LGBTQ+ therapist Grand Blanc"
- "telehealth therapy Michigan"

## Step 5: Set Up Regular Monitoring

### Weekly Tasks:
- Check for new coverage issues
- Review performance trends
- Monitor mobile usability reports

### Monthly Tasks:
- Analyze search query performance
- Review and update content based on search data
- Check for manual actions or security issues

## Troubleshooting Common Issues

### Verification Failed
- Ensure the meta tag is in the `<head>` section
- Clear browser cache and try again
- Wait 24-48 hours for DNS changes

### Pages Not Indexed
- Check robots.txt file
- Ensure pages are linked from other pages
- Submit individual URLs for indexing

### Mobile Usability Issues
- Test pages on mobile devices
- Check for tap target size issues
- Verify text is readable without zooming

## Expected Timeline

- **Verification**: Immediate to 24 hours
- **Sitemap Processing**: 1-7 days
- **Initial Indexing**: 1-14 days
- **Full Site Crawling**: 2-4 weeks
- **Search Performance Data**: 2-3 days after indexing

## Contact Information

If you need assistance with GSC setup:
- **Email**: kevin@ahycc.com
- **Phone**: (866) 227-2708

## Security Notes

- Never share your GSC verification code publicly
- Only add trusted users to your GSC property
- Monitor for unexpected changes in search performance
- Set up email alerts for critical issues

---

**Last Updated**: January 2024
**Reviewed by**: Kevin B. Stachowiak, MSW, LMSW