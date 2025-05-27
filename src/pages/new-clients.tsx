
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText, ClipboardList, Clock, MapPin, CreditCard, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";

export default function NewClientsPage() {
  const faqs = [
    {
      question: "How do I know if therapy is right for me?",
      answer: "Therapy can be beneficial for anyone looking to improve their mental health, work through challenges, or enhance personal growth. If you're experiencing persistent feelings of sadness, anxiety, stress, or having difficulty coping with life's challenges, therapy may be particularly helpful. During our initial consultation, we can discuss your specific situation and determine if my approach is a good fit for your needs."
    },
    {
      question: "How long does therapy typically last?",
      answer: "The duration of therapy varies based on your individual needs and goals. Some clients benefit from short-term therapy (8-12 sessions) focused on specific issues, while others prefer longer-term support. We'll regularly review your progress and adjust our approach as needed. My goal is to provide you with the tools to eventually continue your growth independently."
    },
    {
      question: "What's the difference between a therapist, psychologist, and psychiatrist?",
      answer: "As a Licensed Masters Social Worker (LMSW), I provide therapy and counseling services. Psychologists typically have a doctoral degree and may offer psychological testing in addition to therapy. Psychiatrists are medical doctors who can prescribe medication but often don't provide talk therapy. While I don't prescribe medication, I can collaborate with your psychiatrist or primary care physician if medication is part of your treatment plan."
    },
    {
      question: "Will my insurance cover therapy sessions?",
      answer: "I accept many major insurance plans. Coverage depends on your specific plan and benefits. I recommend contacting your insurance provider to verify your mental health benefits, including deductibles, co-payments, and session limits. For more detailed information, please visit our Insurance & Fees page."
    },
    {
      question: "Is everything I share in therapy confidential?",
      answer: "Yes, with a few important exceptions. As a licensed therapist, I'm legally required to break confidentiality if there's imminent risk of harm to yourself or others, suspected abuse of children or vulnerable adults, or if required by court order. I'll always discuss these limitations with you at the beginning of our work together and aim to involve you in any decisions about disclosures when possible."
    }
  ];

  return (
    <Layout>
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">For New Clients</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to know about starting therapy with A Healthier You Counseling Center. I'm here to make the process as comfortable and straightforward as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Getting Started</h2>
              <p className="text-lg text-gray-700 mb-6">
                Starting therapy is a courageous step toward better mental health and well-being. Here's what to expect when beginning your therapy journey with me:
              </p>

              <div className="space-y-8">
                <div className="flex">
                  <div className="mr-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <FileText className="h-6 w-6 text-sage-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">1. Initial Contact</h3>
                    <p className="text-gray-700">
                      Reach out via phone, email, or the contact form. I'll respond within 24-48 hours to briefly discuss your needs and answer initial questions.
                    </p>
                  </div>
                </div>

                <div className="flex">
                  <div className="mr-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <Clock className="h-6 w-6 text-sage-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">2. Scheduling</h3>
                    <p className="text-gray-700">
                      We'll find a time that works for your schedule. You can book directly through my secure client portal, or I can assist you with scheduling your first appointment.
                    </p>
                  </div>
                </div>

                <div className="flex">
                  <div className="mr-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <ClipboardList className="h-6 w-6 text-sage-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">3. Paperwork</h3>
                    <p className="text-gray-700">
                      Before your first session, you'll receive intake forms to complete through my secure client portal. These forms gather basic information about your background, current concerns, and treatment goals.
                    </p>
                  </div>
                </div>

                <div className="flex">
                  <div className="mr-4">
                    <div className="bg-sage-100 p-3 rounded-full">
                      <CheckCircle2 className="h-6 w-6 text-sage-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">4. First Session</h3>
                    <p className="text-gray-700">
                      Your initial session will focus on getting to know each other, discussing your concerns in more detail, and beginning to develop a treatment plan tailored to your specific needs and goals.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Practical Information</h2>
              
              <Card className="border-sage-200 mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <MapPin className="h-6 w-6 text-sage-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900">Office Location</h3>
                  </div>
                  <p className="text-gray-700 mb-4">
                    A Healthier You Counseling Center<br />
                    10751 S. Saginaw Street, Suite L<br />
                    Grand Blanc, MI 48439
                  </p>
                  <p className="text-gray-700 mb-4">
                    The office is located in a professional building with ample parking. The suite is on the ground floor and is wheelchair accessible.
                  </p>
                  <Button asChild variant="outline" className="w-full border-sage-300 text-sage-700 hover:bg-sage-50">
                    <a href="https://goo.gl/maps/YourGoogleMapsLink" target="_blank" rel="noopener noreferrer">
                      Get Directions
                    </a>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-sage-200 mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Clock className="h-6 w-6 text-sage-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900">Session Information</h3>
                  </div>
                  <div className="space-y-3 text-gray-700">
                    <p><strong>Session Length:</strong> Individual and family therapy sessions are typically 50 minutes.</p>
                    <p><strong>Office Hours:</strong> Monday-Friday: 9:00 AM - 5:00 PM, Saturday: By appointment, Sunday: Closed</p>
                    <p><strong>Telehealth:</strong> Secure video sessions are available for clients who prefer remote therapy or cannot attend in-person.</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-sage-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <CreditCard className="h-6 w-6 text-sage-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900">Payment Information</h3>
                  </div>
                  <p className="text-gray-700 mb-4">
                    I accept most major insurance plans and offer self-pay options. Payment is due at the time of service. For detailed information about insurance coverage and fees, please visit our Insurance & Fees page.
                  </p>
                  <Button asChild className="w-full bg-sage-600 hover:bg-sage-700 text-white">
                    <Link href="/insurance-fees">
                      View Insurance & Fees
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">Common Questions from New Clients</h2>
            
            <Accordion type="single" collapsible className="bg-white rounded-lg shadow-sm border border-sage-100">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium text-gray-900 px-6 hover:text-sage-700 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4 text-gray-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="bg-sage-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Begin Your Journey?</h3>
            <p className="text-lg text-gray-700 mb-6">
              Taking the first step can be the hardest part. I'm here to support you every step of the way. Reach out today to schedule your initial consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-sage-600 hover:bg-sage-700 h-11 min-w-[180px] text-white">
                <Link href="/#contact">
                  Contact Me
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
