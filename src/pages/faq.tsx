
import Layout from "@/components/layout/Layout";
import { FAQData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import Head from "next/head";
import { ChevronDown, ChevronUp, Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  // Enhanced FAQ schema with voice search optimization
  const faqSchema: FAQData = {
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What types of therapy do you offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "I offer individual therapy for adults, specializing in depression, anxiety, trauma, and LGBTQ+ affirming care. My approach is client-centered and evidence-based, drawing from cognitive-behavioral therapy, mindfulness practices, and strengths-based interventions."
        }
      },
      {
        "@type": "Question",
        name: "Do you accept insurance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, I accept many major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, United Healthcare, Medicare, and Medicaid. I also offer self-pay options with a sliding scale fee structure for those without insurance coverage."
        }
      },
      {
        "@type": "Question",
        name: "How long are therapy sessions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Initial consultations are 45 minutes, and regular therapy sessions are typically 50-55 minutes."
        }
      },
      {
        "@type": "Question",
        name: "Do you offer virtual sessions?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, I offer secure, HIPAA-compliant telehealth therapy sessions for clients throughout Michigan. Telehealth provides the same quality care as in-person sessions, with the added convenience of attending from your home or other private location."
        }
      },
      {
        "@type": "Question",
        name: "How can I request an appointment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can schedule an appointment through my online booking system, which shows all available times. Alternatively, you can call my office at (866) 227-2708 or email kevin@ahycc.com to request an appointment."
        }
      },
      {
        "@type": "Question",
        name: "Are you a licensed therapist in Michigan?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, I am a Licensed Masters Social Worker (LMSW) in the state of Michigan. I have specialized training in mental health treatment and am qualified to provide therapy services throughout Michigan."
        }
      },
      {
        "@type": "Question",
        name: "Do you provide LGBTQ+ affirming care?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, I provide LGBTQ+ affirming care and have additional training in gender-affirming therapy. I create a safe, supportive environment for LGBTQ+ individuals and can assist with gender transition support when appropriate."
        }
      },
      {
        "@type": "Question",
        name: "What is your location in Grand Blanc?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "My office is located at 10751 S Saginaw St, Suite L, Grand Blanc, MI 48439. I serve clients throughout the Grand Blanc area and surrounding communities in Michigan."
        }
      }
    ]
  };

  const faqs = [
    {
      question: "What types of therapy do you offer?",
      answer: "I offer individual therapy for adults, specializing in depression, anxiety, trauma, and LGBTQ+ affirming care. My approach is client-centered and evidence-based, drawing from cognitive-behavioral therapy (CBT), mindfulness practices, solution-focused brief therapy, and strengths-based interventions. Each treatment plan is tailored to your specific needs and goals."
    },
    {
      question: "Do you accept insurance?",
      answer: "Yes, I accept many major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, United Healthcare, Medicare, and Medicaid. I also offer self-pay options with a sliding scale fee structure for those without insurance coverage. Please contact my office to verify your specific insurance benefits and coverage details."
    },
    {
      question: "How long are therapy sessions?",
      answer: "Initial consultations are typically 45 minutes to allow time for a comprehensive assessment and treatment planning. Regular therapy sessions are 50-55 minutes and are usually scheduled weekly or biweekly, depending on your individual needs and treatment goals."
    },
    {
      question: "Do you offer virtual sessions?",
      answer: "Yes, I offer secure, HIPAA-compliant telehealth therapy sessions for clients throughout Michigan. Telehealth provides the same quality care as in-person sessions, with the added convenience of attending from your home or other private location. All you need is a reliable internet connection and a private space."
    },
    {
      question: "How can I request an appointment?",
      answer: "You can schedule an appointment through my online booking system at ahealthieryoucounselingcenter.clientsecure.me, which shows all available times. Alternatively, you can call my office at (866) 227-2708 or email kevin@ahycc.com to request an appointment. I typically respond to new client inquiries within 24-48 hours."
    },
    {
      question: "Are you a licensed therapist in Michigan?",
      answer: "Yes, I am a Licensed Masters Social Worker (LMSW) in the state of Michigan. I have specialized training in mental health treatment with a focus on depression, anxiety, and LGBTQ+ affirming care. I am qualified to provide therapy services throughout Michigan and maintain all required continuing education credits."
    },
    {
      question: "Do you provide LGBTQ+ affirming care?",
      answer: "Yes, I provide LGBTQ+ affirming care and have additional training in gender-affirming therapy. I create a safe, supportive environment for LGBTQ+ individuals and can assist with gender transition support, including letters for gender-affirming medical care when appropriate. My practice welcomes individuals of all sexual orientations and gender identities."
    },
    {
      question: "What is your location in Grand Blanc?",
      answer: "My office is located at 10751 S Saginaw St, Suite L, Grand Blanc, MI 48439. I serve clients throughout the Grand Blanc area and surrounding communities in Michigan. The office is easily accessible with parking available, and I also offer telehealth sessions for added convenience."
    },
    {
      question: "What should I expect in my first session?",
      answer: "Your first session will focus on getting to know each other and understanding what brings you to therapy. I'll ask questions about your current challenges, mental health history, and goals for treatment. This helps us develop a clear picture of your needs and how we might work together. You'll also have the opportunity to ask questions about my approach and determine if we're a good fit."
    },
    {
      question: "How do I know if therapy is right for me?",
      answer: "Therapy can be beneficial for anyone experiencing emotional distress, life transitions, relationship challenges, or simply wanting to improve their mental health and well-being. If you're feeling overwhelmed, stuck, or want to develop better coping skills, therapy may be helpful. I offer a consultation to discuss your specific situation and determine if therapy would be beneficial for you."
    }
  ];

  return (
    <Layout>
      <Head>
        <title>Frequently Asked Questions | Therapist Grand Blanc, MI | A Healthier You Counseling</title>
        <meta name="description" content="Get answers to common questions about therapy services in Grand Blanc, MI. Learn about insurance, telehealth, LGBTQ+ care, and scheduling with Licensed Masters Social Worker Kevin B. Stachowiak." />
        <meta name="keywords" content="therapy FAQ Grand Blanc MI, mental health questions, therapist insurance, telehealth therapy, LGBTQ+ therapist, therapy appointment scheduling" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="Frequently Asked Questions | Therapist Grand Blanc, MI" />
        <meta property="og:description" content="Get answers to common questions about therapy services, insurance, telehealth, and LGBTQ+ care in Grand Blanc, Michigan." />
        <meta property="og:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        <meta property="og:url" content="https://ahycc.com/faq" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Frequently Asked Questions | Therapist Grand Blanc, MI" />
        <meta name="twitter:description" content="Get answers to common questions about therapy services, insurance, telehealth, and LGBTQ+ care." />
        <meta name="twitter:image" content="https://ahycc.com/portrait-bottom-right-maspdqw7.png" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://ahycc.com/faq" />
        
        {/* Author and publisher meta tags */}
        <meta name="author" content="Kevin B. Stachowiak, MSW, LMSW" />
        <link rel="author" href="https://ahycc.com/about" />
        <link rel="publisher" href="https://ahycc.com" />
        
        {/* Mobile optimization */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="format-detection" content="telephone=yes" />
        
        {/* Voice search optimization */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      
      <SchemaMarkup type="FAQPage" data={faqSchema} />
      
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about therapy services, insurance, scheduling, and what to expect from your mental health journey.
            </p>
          </div>

          {/* Quick Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="border-sage-200">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 text-sage-600 mx-auto mb-3" aria-hidden="true" />
                <h3 className="font-semibold text-gray-900 mb-2">Call</h3>
                <p className="text-gray-600">
                  <a href="tel:+18662272708" className="hover:text-sage-600 transition-colors" aria-label="Call (866) 227-2708">
                    (866) 227-2708
                  </a>
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-sage-200">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 text-sage-600 mx-auto mb-3" aria-hidden="true" />
                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600">
                  <a href="mailto:kevin@ahycc.com" className="hover:text-sage-600 transition-colors" aria-label="Email kevin@ahycc.com">
                    kevin@ahycc.com
                  </a>
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-sage-200">
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 text-sage-600 mx-auto mb-3" aria-hidden="true" />
                <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
                <p className="text-gray-600 text-sm">
                  10751 S Saginaw St, Suite L<br />
                  Grand Blanc, MI 48439
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-sage-200">
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-sage-600 mx-auto mb-3" aria-hidden="true" />
                <h3 className="font-semibold text-gray-900 mb-2">Hours</h3>
                <p className="text-gray-600 text-sm">
                  Mon-Fri: 9:00 AM - 5:00 PM<br />
                  Telehealth Available
                </p>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">Common Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-sage-200">
                  <CardContent className="p-0">
                    <button
                      onClick={() => toggleItem(index)}
                      className="w-full p-6 text-left flex justify-between items-center hover:bg-sage-50 transition-colors min-h-[44px]"
                      aria-expanded={openItems.includes(index)}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                      {openItems.includes(index) ? (
                        <ChevronUp className="h-5 w-5 text-sage-600 flex-shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-sage-600 flex-shrink-0" aria-hidden="true" />
                      )}
                    </button>
                    {openItems.includes(index) && (
                      <div id={`faq-answer-${index}`} className="px-6 pb-6">
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-sage-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Still Have Questions?</h3>
            <p className="text-gray-600 mb-6">
              I'm here to help answer any additional questions you may have about therapy services, insurance coverage, or scheduling. Don't hesitate to reach out.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-sage-600 hover:bg-sage-700 h-11 min-w-[180px] min-h-[44px]" aria-label="Contact Kevin B. Stachowiak with questions">
                <Link href="/#contact">
                  Contact Me
                </Link>
              </Button>
            </div>
          </div>
          
          {/* E-E-A-T Authority Footer */}
          <div className="mt-12 pt-8 border-t border-sage-200 text-center">
            <p className="text-sm text-gray-600">
              <strong>Reviewed by Kevin B. Stachowiak, MSW, LMSW</strong><br />
              Licensed Masters Social Worker | A Healthier You Counseling Center, PLLC<br />
              10751 S Saginaw St, Suite L, Grand Blanc, MI 48439 | (866) 227-2708
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
