
# A Healthier You Counseling Center Website

A comprehensive mental health therapy website built with Next.js 14, TypeScript, and Supabase. This professional website serves Kevin B. Stachowiak, LMSW's therapy practice in Grand Blanc, Michigan, specializing in depression, anxiety, and LGBTQ+ affirming care.

## 🌟 Features

### Core Functionality
- **Responsive Design**: Mobile-first approach with optimized layouts
- **SEO Optimized**: Advanced schema markup, meta tags, and local SEO
- **Accessibility**: WCAG 2.1 AA compliant with screen reader support
- **Performance**: Optimized images, lazy loading, and code splitting
- **Security**: HIPAA-compliant design with secure data handling

### Key Components
- **Interactive Chatbot**: AI-powered assistance for visitors
- **Online Scheduling**: SimplePractice integration for appointments
- **Mental Health Assessments**: PHQ-9, GAD-7, and custom tools
- **Client Portal**: Secure access to therapy resources
- **Blog System**: Mental health articles and resources
- **Testimonial Management**: Client feedback and video testimonials
- **Insurance Verification**: Automated insurance checking tools

### Specialized Features
- **LGBTQ+ Affirming Content**: Inclusive language and resources
- **Crisis Support**: Emergency resources and intervention tools
- **Telehealth Ready**: Virtual therapy session support
- **Michigan Resources**: Local mental health resources and referrals
- **Wellness Dashboard**: Self-care tools and progress tracking

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (Page Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom sage green theme
- **UI Components**: Shadcn/UI + Radix UI
- **Icons**: Lucide React
- **Animations**: Framer Motion + GSAP

### Backend & Database
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Real-time**: Supabase Realtime

### Additional Libraries
- **Forms**: React Hook Form + Zod validation
- **Analytics**: Custom analytics implementation
- **Maps**: Google Maps integration
- **Chatbot**: React Chatbot Kit
- **Image Optimization**: Next.js Image + custom optimizers

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Google Maps API key (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/a-healthier-you-counseling.git
   cd a-healthier-you-counseling
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # Google Maps (Optional)
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   
   # Site Configuration
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```

4. **Set up Supabase database**
   Run the SQL commands in `/docs/supabase-setup.sql` to create the necessary tables.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Shadcn/UI components
│   ├── layout/         # Layout components (Header, Footer, etc.)
│   ├── home/           # Homepage sections
│   ├── chatbot/        # Chatbot functionality
│   ├── scheduling/     # Appointment scheduling
│   ├── assessments/    # Mental health assessments
│   ├── testimonials/   # Client testimonials
│   ├── seo/           # SEO components
│   ├── accessibility/ # Accessibility features
│   └── ...            # Other feature components
├── pages/              # Next.js pages
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── services/           # API services
├── types/              # TypeScript type definitions
├── styles/             # CSS and styling
└── utils/              # Helper utilities
```

## 🔧 Configuration

### Therapist Information
Update therapist details in `/src/config/therapistInfo.ts`:
- Name and credentials
- Contact information
- Specialties and approaches
- Bio and background

### Site Configuration
Modify site settings in `/src/config/siteConfig.ts`:
- Business information
- Contact details
- Social media links
- SEO settings

### Styling
Customize the theme in `/src/styles/globals.css`:
- Color palette (currently sage green)
- Typography
- Component styling

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📊 Features Overview

### Pages Included
- **Homepage**: Hero, services, testimonials, contact
- **About**: Therapist bio and credentials
- **Services**: Depression/anxiety, LGBTQ+ care, telehealth
- **Resources**: Mental health tools and Michigan-specific resources
- **Blog**: Articles and mental health content
- **Contact**: Contact form, location, scheduling
- **Legal**: Privacy policy, terms of service
- **Tools**: Assessments, insurance verification, client intake

### SEO Features
- Schema markup for local business
- Meta tags optimization
- Sitemap generation
- Local SEO citations
- Image optimization
- Performance monitoring

### Accessibility Features
- WCAG 2.1 AA compliance
- Screen reader support
- Keyboard navigation
- High contrast mode
- Text scaling options
- Focus management

## 🔒 Security & Compliance

- **HIPAA Considerations**: Secure forms and data handling
- **Content Security Policy**: XSS protection
- **Data Validation**: Zod schema validation
- **Rate Limiting**: API protection
- **Secure Headers**: Security best practices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is proprietary software for A Healthier You Counseling Center.

## 📞 Support

For technical support or questions:
- **Email**: help@ahycc.com
- **Phone**: (866) 227-2708
- **Address**: 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439

## 🙏 Acknowledgments

- Built with [Softgen.ai](https://softgen.ai)
- UI components from [Shadcn/UI](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)
- Powered by [Supabase](https://supabase.com)

---

**A Healthier You Counseling Center** - Empowering You to Thrive, Not Just Survive
