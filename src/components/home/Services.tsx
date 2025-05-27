
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { Brain, Users, Video, Heart } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "depression-anxiety",
      icon: <Brain className="h-10 w-10 text-sage-600" />,
      title: "Depression & Anxiety",
      description: "Evidence-based therapy for mood disorders, anxiety, panic, and stress management using CBT, mindfulness, and other proven approaches.",
      link: "/services/depression-anxiety"
    },
    {
      id: "individual-therapy",
      icon: <Heart className="h-10 w-10 text-sage-600" />,
      title: "Individual Therapy",
      description: "Personalized one-on-one therapy for adults facing life transitions, relationship issues, grief, trauma, and personal growth.",
      link: "/services/individual-therapy"
    },
    {
      id: "transgender-care",
      icon: <Users className="h-10 w-10 text-sage-600" />,
      title: "Gender-Affirming Care",
      description: "Supportive therapy for gender exploration, transition support, and letters for gender-affirming medical care following WPATH standards.",
      link: "/services/transgender-care"
    },
    {
      id: "telehealth",
      icon: <Video className="h-10 w-10 text-sage-600" />,
      title: "Telehealth Services",
      description: "Secure, HIPAA-compliant virtual therapy sessions offering the same quality care with added convenience and accessibility.",
      link: "/services/telehealth"
    }
  ];

  return (
    <section id="services" className="py-20 bg-sage-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">My Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Evidence-based therapy services tailored to your unique needs, delivered with compassion and expertise.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service) => (
            <Card key={service.id} className="border-sage-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
              <CardContent className="p-8 flex flex-col h-full">
                <div className="bg-white p-4 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-sm">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{service.description}</p>
                <div className="mt-auto pt-4 border-t border-sage-100">
                  <Button 
                    asChild 
                    variant="outline" 
                    className="w-full border-sage-400 text-sage-700 hover:bg-sage-50 h-12 font-medium"
                  >
                    <Link href={service.link}>
                      Learn More
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button 
            asChild 
            size="lg" 
            className="bg-sage-600 hover:bg-sage-700 text-white h-14 px-10 text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Link href="/services">
              View All Services
            </Link>
          </Button>
          
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl border border-sage-200 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">LGBTQ+ Affirming Care</h3>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                As a therapist at A Healthier You Counseling Center, I am committed to providing a safe, affirming space for LGBTQ+ individuals. I respect and validate your identity, experiences, and journey.
              </p>
              <Button 
                asChild 
                variant="outline" 
                className="border-sage-400 text-sage-700 hover:bg-sage-50 h-12 px-8 font-medium"
              >
                <Link href="/services/transgender-care">
                  Learn About My Affirming Approach
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
