
import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Calendar, 
  MessageSquare, 
  Send,
  FileText
} from 'lucide-react';
import Head from 'next/head';
import SchemaMarkup from '@/components/seo/SchemaMarkup';
import { LocalBusinessData } from '@/types/schema';
import ClientSideGoogleMap from '@/components/map/ClientSideGoogleMap';
import { trackEvent } from '@/lib/analytics';
import SimplePracticeContactWidget from '@/components/contact/SimplePracticeContactWidget';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    consent: false
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.consent) {
      setError('Please consent to our privacy policy before submitting.');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Track the contact form submission
      trackEvent('contact_form_submit', { 
        subject: formData.subject 
      });
      
      // In a real implementation, you would send this data to your backend
      // await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        consent: false
      });
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('There was an error submitting your message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Schema data for SEO
  const businessData: LocalBusinessData = {
    "@type": "LocalBusiness",
    name: "A Healthier You Counseling Center",
    description: "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and other mental health concerns.",
    url: "https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work/contact",
    address: {
      "@type": "PostalAddress",
      streetAddress: "10751 S. Saginaw Street, Suite L",
      addressLocality: "Grand Blanc",
      addressRegion: "MI",
      postalCode: "48439",
      addressCountry: "US"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "42.927563",
      longitude: "-83.628977"
    },
    telephone: "+18662272708",
    priceRange: "$$",
    openingHours: "Mo,Tu,We,Th,Fr 09:00-17:00"
  };
  
  return (
    <Layout>
      <Head>
        <title>Contact | A Healthier You Counseling Center | Grand Blanc, MI</title>
        <meta name="description" content="Contact A Healthier You Counseling Center in Grand Blanc, Michigan. Reach out for therapy services, appointment scheduling, or general inquiries. We're here to help you on your mental health journey." />
        <meta name="keywords" content="contact therapist Grand Blanc, therapy appointment Michigan, mental health contact, counseling services contact, A Healthier You Counseling Center contact" />
        <link rel="canonical" href="https://3000-5255a4b4-406b-41bc-bd05-ccf103217ba7.h1100.daytona.work/contact" />
      </Head>
      
      <SchemaMarkup type="LocalBusiness" data={businessData} />
      
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">Contact Us</h1>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-sage-600" />
                  Office Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-sage-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium">A Healthier You Counseling Center</h3>
                      <p className="text-gray-600">10751 S. Saginaw Street, Suite L</p>
                      <p className="text-gray-600">Grand Blanc, MI 48439</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-sage-600" />
                    <div>
                      <h3 className="font-medium">Phone</h3>
                      <a href="tel:+18662272708" className="text-sage-600 hover:underline">(866) 227-2708</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-sage-600" />
                    <div>
                      <h3 className="font-medium">Email</h3>
                      <a href="mailto:help@ahycc.com" className="text-sage-600 hover:underline">help@ahycc.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-sage-600" />
                    <div>
                      <h3 className="font-medium">Office Hours</h3>
                      <p className="text-gray-600">Monday - Friday: 9:00 AM - 5:00 PM</p>
                      <p className="text-gray-600">Saturday - Sunday: Closed</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <ClientSideGoogleMap 
                    height="300px"
                    apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}
                    center={{ lat: 42.927563, lng: -83.628977 }}
                    zoom={15}
                    showInfoWindow={true}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div>
            <Tabs defaultValue="form">
              <TabsList className="grid grid-cols-3 mb-6">
                <TabsTrigger value="form" className="flex items-center gap-1">
                  <MessageSquare className="h-4 w-4" />
                  <span>Contact Form</span>
                </TabsTrigger>
                <TabsTrigger value="appointment" className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Schedule</span>
                </TabsTrigger>
                <TabsTrigger value="documents" className="flex items-center gap-1">
                  <FileText className="h-4 w-4" />
                  <span>Forms</span>
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="form">
                <Card>
                  <CardHeader>
                    <CardTitle>Send a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {submitted ? (
                      <div className="text-center py-8">
                        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                        <p className="text-gray-600 mb-6">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                        <Button onClick={() => setSubmitted(false)}>Send Another Message</Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium mb-1">Your Name</label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            placeholder="Full Name"
                            required
                          />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
                            <Input
                              id="email"
                              type="email"
                              value={formData.email}
                              onChange={(e) => handleChange('email', e.target.value)}
                              placeholder="your@email.com"
                              required
                            />
                          </div>
                          <div>
                            <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone (Optional)</label>
                            <Input
                              id="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => handleChange('phone', e.target.value)}
                              placeholder="(123) 456-7890"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label htmlFor="subject" className="block text-sm font-medium mb-1">Subject</label>
                          <Input
                            id="subject"
                            value={formData.subject}
                            onChange={(e) => handleChange('subject', e.target.value)}
                            placeholder="How can I help you?"
                            required
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
                          <Textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) => handleChange('message', e.target.value)}
                            placeholder="Please share your questions or concerns..."
                            rows={5}
                            required
                          />
                        </div>
                        
                        <div className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            id="consent"
                            checked={formData.consent}
                            onChange={(e) => handleChange('consent', e.target.checked)}
                            className="mt-1"
                          />
                          <label htmlFor="consent" className="text-sm text-gray-600">
                            I understand that this form is for general inquiries only and not for emergencies or 
                            sharing sensitive health information. For immediate help, please call 911 or the National 
                            Suicide Prevention Lifeline at 988.
                          </label>
                        </div>
                        
                        {error && (
                          <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                            {error}
                          </div>
                        )}
                        
                        <Button 
                          type="submit" 
                          className="w-full"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="mr-2 h-4 w-4" />
                              Send Message
                            </>
                          )}
                        </Button>
                        
                        <p className="text-xs text-gray-500 text-center">
                          Your information is protected by our <Link href="/privacy-policy" className="text-sage-600 hover:underline">Privacy Policy</Link>.
                        </p>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="appointment">
                <Card>
                  <CardHeader>
                    <CardTitle>Schedule an Appointment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <p className="text-gray-600">
                        You can schedule an appointment directly through my secure client portal. 
                        This allows you to see my availability in real-time and choose a time that works best for you.
                      </p>
                      
                      <SimplePracticeContactWidget />
                      
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="font-medium text-blue-800 mb-2">Appointment Information</h3>
                        <ul className="text-sm text-blue-700 space-y-2">
                          <li>• Initial sessions are 60 minutes</li>
                          <li>• Follow-up sessions are typically 45-50 minutes</li>
                          <li>• Both in-person and telehealth options are available</li>
                          <li>• Please arrive 15 minutes early for your first appointment</li>
                          <li>• 24-hour cancellation notice is required</li>
                        </ul>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-4">
                          If you prefer to schedule by phone, please call:
                        </p>
                        <a 
                          href="tel:+18662272708" 
                          className="inline-flex items-center justify-center gap-2 bg-sage-600 hover:bg-sage-700 text-white px-4 py-2 rounded-md transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                          (866) 227-2708
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="documents">
                <Card>
                  <CardHeader>
                    <CardTitle>Client Forms & Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <p className="text-gray-600">
                        The following forms can be completed online through the secure client portal. 
                        You'll receive access after scheduling your first appointment.
                      </p>
                      
                      <div className="space-y-4">
                        <div className="border rounded-lg p-4">
                          <h3 className="font-medium mb-2">New Client Intake Form</h3>
                          <p className="text-sm text-gray-600 mb-3">
                            Basic information, medical history, and current concerns.
                          </p>
                          <Button variant="outline" disabled>
                            Available in Client Portal
                          </Button>
                        </div>
                        
                        <div className="border rounded-lg p-4">
                          <h3 className="font-medium mb-2">Informed Consent</h3>
                          <p className="text-sm text-gray-600 mb-3">
                            Details about therapy services, policies, and your rights as a client.
                          </p>
                          <Button variant="outline" disabled>
                            Available in Client Portal
                          </Button>
                        </div>
                        
                        <div className="border rounded-lg p-4">
                          <h3 className="font-medium mb-2">HIPAA Notice of Privacy Practices</h3>
                          <p className="text-sm text-gray-600 mb-3">
                            How your health information may be used and disclosed.
                          </p>
                          <Link href="/privacy-policy" className="inline-block">
                            <Button>
                              View Document
                            </Button>
                          </Link>
                        </div>
                        
                        <div className="border rounded-lg p-4">
                          <h3 className="font-medium mb-2">Insurance & Payment Information</h3>
                          <p className="text-sm text-gray-600 mb-3">
                            Details about accepted insurance plans and payment options.
                          </p>
                          <Link href="/insurance-fees" className="inline-block">
                            <Button>
                              View Information
                            </Button>
                          </Link>
                        </div>
                      </div>
                      
                      <div className="bg-amber-50 p-4 rounded-lg">
                        <h3 className="font-medium text-amber-800 mb-2">Important Note</h3>
                        <p className="text-sm text-amber-700">
                          For your privacy and security, all forms containing personal or health information 
                          are only accessible through the secure client portal. This ensures your information 
                          is protected according to HIPAA regulations.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
        
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div>
              <h3 className="font-medium mb-2">Do you offer telehealth sessions?</h3>
              <p className="text-gray-600">
                Yes, I offer secure video sessions for clients throughout Michigan. 
                Telehealth is a convenient option that provides the same quality care as in-person sessions.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">What insurance do you accept?</h3>
              <p className="text-gray-600">
                I accept most major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, and Medicare. 
                Please contact me to verify your specific coverage.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">How long does therapy typically last?</h3>
              <p className="text-gray-600">
                The duration varies based on your needs and goals. Some clients benefit from short-term therapy 
                (8-12 sessions), while others prefer longer-term support.
              </p>
            </div>
            <div>
              <h3 className="font-medium mb-2">What if I need to cancel an appointment?</h3>
              <p className="text-gray-600">
                I require 24-hour notice for cancellations to avoid a fee. You can cancel or reschedule through 
                the client portal or by calling my office.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
