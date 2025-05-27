
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, ArrowRight, CheckCircle, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import MetaTags from "@/components/seo/MetaTags";

export default function DepressionAnxietyTherapy() {
  const handleScheduleClick = () => {
    window.open("https://portal.monarchtherapy.com/", "_blank", "noopener,noreferrer");
  };

  return (
    <Layout>
      <MetaTags
        title="Depression & Anxiety Therapy in Grand Blanc, MI | A Healthier You"
        description="Effective, compassionate therapy for depression and anxiety in Grand Blanc, Michigan. Evidence-based approaches to help you rediscover joy and manage worry."
        keywords="depression therapy Grand Blanc, anxiety treatment Michigan, depression counseling 48439, anxiety therapist near me, mental health Grand Blanc, stress management therapy"
      />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-sage-50 to-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(#65a30d_1px,transparent_1px)] [background-size:20px_20px]"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px] relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full bg-sage-100 text-sage-800 text-sm font-medium">
                <Brain className="h-4 w-4 mr-2" /> Specialized Mental Health Care
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Depression & Anxiety Therapy in Grand Blanc</h1>
              
              <p className="text-xl text-sage-700 font-semibold mb-4">
                Find relief from overwhelming emotions and rediscover joy in your life
              </p>
              
              <p className="text-lg text-gray-600 mb-8">
                If you're feeling overwhelmed, stuck in sadness, or constantly on edge, you're not alone. As a licensed therapist in Grand Blanc, Michigan, I provide evidence-based therapy to help you manage depression and anxiety symptoms and build a more fulfilling life.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-sage-600 hover:bg-sage-700 text-white"
                  onClick={handleScheduleClick}
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule a Consultation
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-sage-300 text-sage-700 hover:bg-sage-50"
                  asChild
                >
                  <Link href="#approach">
                    Learn About My Approach
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-xl overflow-hidden shadow-xl h-[400px]">
                <Image 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                  alt="A calm, supportive therapy environment in Grand Blanc, Michigan"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-sage-100 rounded-full -z-10"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-sage-200 rounded-full opacity-50 -z-10"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Symptoms Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Are You Experiencing These Symptoms?</h2>
            <p className="text-xl text-gray-600">
              Depression and anxiety can manifest in many ways. If you recognize these signs, therapy can help.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-sage-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Brain className="h-6 w-6 text-sage-600 mr-3" />
                  Signs of Depression
                </h3>
                
                <ul className="space-y-4">
                  {[
                    "Persistent sadness or emptiness",
                    "Loss of interest in activities you once enjoyed",
                    "Changes in appetite or weight",
                    "Sleep disturbances (too much or too little)",
                    "Fatigue or loss of energy",
                    "Feelings of worthlessness or excessive guilt",
                    "Difficulty concentrating or making decisions",
                    "Thoughts of death or suicide"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-sage-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card className="border-sage-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Brain className="h-6 w-6 text-sage-600 mr-3" />
                  Signs of Anxiety
                </h3>
                
                <ul className="space-y-4">
                  {[
                    "Excessive worry or fear",
                    "Restlessness or feeling on edge",
                    "Muscle tension or physical discomfort",
                    "Rapid heartbeat or breathing",
                    "Difficulty controlling worry",
                    "Trouble concentrating",
                    "Sleep disturbances",
                    "Avoidance of anxiety-provoking situations"
                  ].map((symptom, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-sage-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
          
          <div className="max-w-3xl mx-auto mt-12 text-center">
            <p className="text-gray-600 italic">
              If you're experiencing several of these symptoms for more than two weeks, it may be time to seek professional support. Depression and anxiety are highly treatable conditions.
            </p>
          </div>
        </div>
      </section>
      
      {/* Approach Section */}
      <section id="approach" className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">My Approach to Depression & Anxiety Treatment</h2>
            <p className="text-xl text-gray-600">
              I use evidence-based therapeutic approaches tailored to your unique needs and circumstances.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Cognitive Behavioral Therapy (CBT)",
                description: "Identify and change negative thought patterns that contribute to depression and anxiety. Develop practical skills to manage symptoms and improve daily functioning."
              },
              {
                title: "Mindfulness-Based Techniques",
                description: "Learn to stay present and develop a non-judgmental awareness of thoughts and feelings. Reduce rumination and worry through mindfulness practices."
              },
              {
                title: "Solution-Focused Therapy",
                description: "Focus on solutions rather than problems. Set achievable goals and build on your existing strengths to create positive change."
              },
              {
                title: "Acceptance and Commitment Therapy (ACT)",
                description: "Accept difficult thoughts and feelings while committing to behaviors that improve and enrich your life. Develop psychological flexibility."
              },
              {
                title: "Interpersonal Therapy",
                description: "Address relationship issues that may contribute to depression and anxiety. Improve communication skills and build stronger support networks."
              },
              {
                title: "Holistic Approach",
                description: "Consider all aspects of your well-being, including physical health, sleep, nutrition, and exercise. Develop a comprehensive plan for overall wellness."
              }
            ].map((approach, index) => (
              <Card key={index} className="border-sage-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{approach.title}</h3>
                  <p className="text-gray-600">{approach.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="max-w-3xl mx-auto mt-12 bg-white p-8 rounded-lg border border-sage-200 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Why Choose Me for Depression & Anxiety Treatment?</h3>
            
            <ul className="space-y-4">
              {[
                "Licensed Masters Social Worker (LMSW) with specialized training in depression and anxiety treatment",
                "Evidence-based approaches tailored to your unique needs and goals",
                "Compassionate, non-judgmental environment where you can feel safe and understood",
                "Practical tools and strategies you can use in your daily life",
                "Flexible scheduling options, including telehealth sessions",
                "Conveniently located in Grand Blanc, Michigan"
              ].map((point, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-sage-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      
      {/* Michigan-Specific Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto">
            <div className="bg-blue-50 p-8 rounded-lg border border-blue-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Depression & Anxiety in Michigan</h3>
              
              <p className="text-gray-700 mb-4">
                Michigan residents face unique challenges that can contribute to depression and anxiety, including:
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Seasonal Affective Disorder due to Michigan's long, dark winters</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Economic stressors in our changing industrial landscape</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Environmental concerns, including water quality issues</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Rural isolation in many parts of our state</span>
                </li>
              </ul>
              
              <p className="text-gray-700 mb-4">
                As a therapist practicing in Grand Blanc, I understand these local factors and how they may impact your mental health. My approach incorporates Michigan-specific strategies to address these unique challenges.
              </p>
              
              <div className="mt-6">
                <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Link href="/resources/michigan">
                    Explore Michigan Mental Health Resources
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Client Success Stories</h2>
            <p className="text-xl text-gray-600">
              Read how therapy has helped others overcome depression and anxiety.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                quote: "Working with Kevin has transformed how I handle my anxiety. I've learned practical techniques that help me manage my symptoms and actually enjoy life again. For the first time in years, I feel hopeful about my future.",
                name: "Sarah M.",
                location: "Grand Blanc, MI"
              },
              {
                quote: "After struggling with depression for most of my adult life, I finally found the right therapist. Kevin's compassionate approach and evidence-based techniques have helped me develop coping skills I use every day. I'm so grateful for his support.",
                name: "Michael T.",
                location: "Flint, MI"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="border-sage-200">
                <CardContent className="p-8">
                  <p className="text-gray-700 italic mb-6">"{testimonial.quote}"</p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center text-sage-800 font-bold mr-3">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="max-w-3xl mx-auto mt-8 text-center">
            <p className="text-sm text-gray-500">
              Testimonials are from real clients with permission. Names have been changed to protect privacy.
            </p>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-sage-600 to-sage-500 rounded-xl p-8 md:p-12 text-white shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Take the First Step?</h2>
              <p className="text-xl opacity-90">
                Depression and anxiety are highly treatable. Let's work together to help you feel better.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-sage-700 hover:bg-gray-100"
                onClick={handleScheduleClick}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Schedule a Consultation
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white/10"
                asChild
              >
                <Link href="/contact">
                  Contact Me
                </Link>
              </Button>
            </div>
            
            <p className="mt-6 text-center text-sm opacity-90">
              Most insurance plans accepted, including Blue Cross Blue Shield, Blue Care Network, Aetna, and more.
            </p>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-16 bg-sage-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Common questions about depression and anxiety therapy
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "How long does therapy for depression or anxiety typically last?",
                answer: "The duration of therapy varies depending on your specific needs, the severity of symptoms, and your goals. Some clients experience significant improvement in 8-12 sessions, while others benefit from longer-term support. We'll regularly assess your progress and adjust our approach as needed."
              },
              {
                question: "Do you accept insurance for depression and anxiety treatment?",
                answer: "Yes, I accept most major insurance plans, including Blue Cross Blue Shield, Blue Care Network, Aetna, Cigna, United Healthcare, and Medicare. I also offer self-pay options and can provide superbills for out-of-network reimbursement."
              },
              {
                question: "What happens in the first therapy session?",
                answer: "The first session is primarily an assessment where we'll discuss your current symptoms, relevant history, and goals for therapy. I'll ask questions to better understand your situation and begin developing a personalized treatment plan. It's also an opportunity for you to ask questions and determine if we're a good fit."
              },
              {
                question: "Do you offer telehealth sessions for depression and anxiety?",
                answer: "Yes, I offer secure, HIPAA-compliant telehealth sessions for clients throughout Michigan. Telehealth provides the same quality care as in-person sessions and can be more convenient for many clients."
              },
              {
                question: "How do I know if therapy is working?",
                answer: "We'll establish clear goals at the beginning of therapy and regularly assess your progress. Signs that therapy is working include reduced symptom severity, improved coping skills, better relationships, and progress toward your personal goals. I use evidence-based approaches and will adjust our treatment plan if needed."
              }
            ].map((faq, index) => (
              <Card key={index} className="border-sage-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-700">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
