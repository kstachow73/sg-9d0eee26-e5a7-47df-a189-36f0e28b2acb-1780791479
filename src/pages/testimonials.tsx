
import Layout from "@/components/layout/Layout";
import ClientTestimonials from "@/components/testimonials/ClientTestimonials";
import { OrganizationData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function TestimonialsPage() {
  // Sample testimonials
  const testimonials = [
    {
      id: "1",
      name: "Sarah M.",
      role: "Depression & Anxiety Client",
      content: "Working with Kevin has been transformative. After struggling with depression for years, I finally feel like I have the tools to manage my mental health effectively. His compassionate approach and practical strategies have made all the difference.",
      rating: 5,
      date: "2023-09-15",
      approved: true
    },
    {
      id: "2",
      name: "Michael T.",
      role: "LGBTQ+ Client",
      content: "Finding a therapist who truly understands LGBTQ+ issues was so important to me. From our first session, I felt validated and supported. The affirming environment has helped me work through identity challenges and build confidence.",
      rating: 5,
      date: "2023-10-22",
      approved: true
    },
    {
      id: "3",
      name: "Jennifer K.",
      role: "Anxiety Management",
      content: "The anxiety management techniques I've learned have completely changed how I handle stress. I used to have panic attacks weekly, but now I have the skills to prevent them before they start. I'm so grateful for the personalized approach.",
      rating: 5,
      date: "2023-11-10",
      approved: true
    },
    {
      id: "4",
      name: "David R.",
      role: "Telehealth Client",
      content: "Even through telehealth sessions, I've been able to make remarkable progress. The convenience of online therapy combined with the same quality care has been exactly what I needed. Highly recommend for anyone with a busy schedule.",
      rating: 5,
      date: "2023-08-05",
      approved: true
    },
    {
      id: "5",
      name: "Alex W.",
      role: "Transgender Care Client",
      content: "Finding a therapist who specializes in transgender care made all the difference in my transition journey. The knowledge, resources, and support provided helped me navigate complex emotions and practical challenges with confidence.",
      rating: 5,
      date: "2023-07-18",
      approved: true
    }
  ];

  // Schema data for SEO - using LocalBusiness instead of Organization for better compatibility
  const organizationSchema: OrganizationData = {
    "@type": "Organization",
    name: "A Healthier You Counseling Center",
    description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.",
    url: "https://ahycc.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10751 S. Saginaw Street, Suite L",
      addressLocality: "Grand Blanc",
      addressRegion: "MI",
      postalCode: "48439",
      addressCountry: "US"
    },
    telephone: "(866) 227-2708",
    review: testimonials.map(testimonial => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: testimonial.name
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: testimonial.rating,
        bestRating: 5
      },
      reviewBody: testimonial.content,
      datePublished: testimonial.date
    }))
  };

  return (
    <Layout>
      <SchemaMarkup type="LocalBusiness" data={organizationSchema} />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-center mb-8">Client Testimonials</h1>
        <p className="text-center text-sage-600 max-w-2xl mx-auto mb-12">
          Here's what my clients have to say about their therapy experiences. I'm grateful for their willingness to share their stories to help others who may be considering therapy.
        </p>
        
        <ClientTestimonials testimonials={testimonials} />
      </div>
    </Layout>
  );
}
