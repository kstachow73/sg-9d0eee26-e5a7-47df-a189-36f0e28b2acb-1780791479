
# Deployment Guide

This guide covers deploying your A Healthier You Counseling website to various platforms.

## 🚀 Quick Deploy to Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free)
- Supabase project set up

### Steps

1. **Push to GitHub** (follow the GitHub setup guide in README.md)

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings

3. **Configure Environment Variables**
   In Vercel dashboard, add these environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_SITE_URL=https://your-vercel-domain.vercel.app
   ```

4. **Deploy**
   - Click "Deploy"
   - Your site will be live in ~2 minutes
   - Automatic deployments on every push to main branch

### Custom Domain Setup
1. In Vercel dashboard, go to "Domains"
2. Add your custom domain (e.g., ahycc.com)
3. Update DNS records as instructed
4. SSL certificate is automatically provisioned

## 🌐 Other Deployment Options

### Netlify
1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables in Netlify dashboard

### Railway
1. Connect GitHub repository
2. Railway auto-detects Next.js
3. Add environment variables
4. Deploy with one click

### DigitalOcean App Platform
1. Create new app from GitHub
2. Select Next.js preset
3. Configure environment variables
4. Deploy

## 🔧 Pre-Deployment Checklist

### Required Configuration
- [ ] Supabase project created and configured
- [ ] Environment variables set
- [ ] Domain name purchased (if using custom domain)
- [ ] SSL certificate configured (automatic with most platforms)

### Optional Configuration
- [ ] Google Maps API key (for location features)
- [ ] Google Analytics setup
- [ ] SimplePractice integration
- [ ] Email service configuration

### Testing
- [ ] Run `npm run build` locally to check for errors
- [ ] Test all forms and interactive features
- [ ] Verify mobile responsiveness
- [ ] Check accessibility features
- [ ] Test chatbot functionality

## 🔒 Security Considerations

### Environment Variables
- Never commit `.env.local` to version control
- Use different Supabase projects for development/production
- Rotate API keys regularly

### HIPAA Compliance
- Ensure hosting platform meets HIPAA requirements
- Configure proper data retention policies
- Set up audit logging
- Review third-party integrations for compliance

## 📊 Post-Deployment

### Monitoring
- Set up uptime monitoring
- Configure error tracking
- Monitor performance metrics
- Set up analytics

### SEO Setup
- Submit sitemap to Google Search Console
- Verify domain ownership
- Set up local business listings
- Configure social media meta tags

### Maintenance
- Regular dependency updates
- Security patches
- Content updates
- Performance optimization

## 🆘 Troubleshooting

### Common Issues

**Build Errors**
- Check TypeScript errors: `npm run type-check`
- Verify all imports are correct
- Ensure environment variables are set

**Runtime Errors**
- Check browser console for errors
- Verify Supabase connection
- Test API endpoints

**Performance Issues**
- Optimize images
- Enable compression
- Use CDN for static assets
- Monitor Core Web Vitals

### Getting Help
- Check deployment platform documentation
- Review Next.js deployment guides
- Contact support if needed

---

For specific deployment questions, refer to your hosting platform's documentation or contact their support team.
