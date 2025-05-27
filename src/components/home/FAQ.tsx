
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";

export default function FAQ() {
  const faqs = [
    {
      question: "What can I expect in our first session?",
      answer: "Our first session is about getting to know each other and understanding your needs. We'll discuss what brings you to therapy, your history, and your goals. I'll explain my approach and answer any questions you have. This initial session helps us determine if we're a good fit and how to proceed with your treatment plan."
    },
    {
      question: "How long does therapy typically last?",
      answer: "The duration of therapy varies based on your individual needs and goals. Some clients benefit from short-term therapy (8-12 sessions) focused on specific issues, while others prefer longer-term support. We'll regularly review your progress and adjust our approach as needed. My goal is to provide you with the tools to eventually continue your growth independently."
    },
    {
      question: "Do you accept insurance?",
      answer: "Yes, I accept many major insurance plans. Please contact me with your insurance information, and we can verify your benefits before your first appointment. I also offer self-pay options and can provide superbills for out-of-network reimbursement."
    },
    {
      question: "What if I need medication as part of my treatment?",
      answer: "While I don't prescribe medication as a therapist, I maintain collaborative relationships with several trusted psychiatrists, psychiatric physician assistants, and nurse practitioners in the area. If we determine that medication might be beneficial as part of your treatment plan, I can provide referrals to these qualified professionals and coordinate care with them to ensure a comprehensive approach to your mental health needs."
    },
    {
      question: "What's the difference between in-person and telehealth sessions?",
      answer: "In-person sessions take place at my office in Grand Blanc, while telehealth sessions are conducted via a secure video platform. Both formats are equally effective for most clients. Telehealth offers convenience and accessibility, while in-person sessions provide a dedicated space away from your daily environment. We can discuss which option might work best for your specific situation."
    },
    {
      question: "What types of mental health concerns do you treat?",
      answer: "I work with a wide range of mental health concerns including depression, anxiety, stress management, relationship issues, grief and loss, life transitions, and trauma. While I do have experience with substance use concerns, my practice primarily focuses on general mental health issues."
    },
    {
      question: "Do you work with clients from all backgrounds?",
      answer: "Yes, I welcome clients from all backgrounds, faiths, cultures, and identities. I'm committed to providing a safe, affirming space for everyone, including members of the LGBTQ+ community. I offer gender-affirming care, including support for those seeking gender-affirming surgeries when appropriate."
    },
    {
      question: "Is everything I share in therapy confidential?",
      answer: "Yes, with a few important exceptions. As a licensed therapist, I'm legally required to break confidentiality if there's imminent risk of harm to yourself or others, suspected abuse of children or vulnerable adults, or if required by court order. I'll always discuss these limitations with you at the beginning of our work together and aim to involve you in any decisions about disclosures when possible."
    },
    {
      question: "How do I schedule an appointment?",
      answer: "Scheduling is easy! You can book directly through my secure online portal at ahealthieryoucounselingcenter.clientsecure.me, call my office at (866) 227-2708, or use the contact form on this website. The online portal is available 24/7 and allows you to see all available appointment times and choose what works best for your schedule."
    }
  ];

  return (
    <section className="py-16 bg-sage-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Answers to common questions about therapy, my approach, and what to expect when working together.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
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

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Have another question that's not answered here?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-sage-600 hover:bg-sage-700 text-white font-medium py-3 px-6 rounded-lg transition-colors h-11 min-w-[180px]">
              <a href="#contact" className="text-white no-underline">
                Ask Me Directly
              </a>
            </Button>
            <div className="inline-block">
              <AppointmentWidget />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
