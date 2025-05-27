
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Heart, Sparkles, ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";
import Link from "next/link";
import MetaTags from "@/components/seo/MetaTags";

export default function TherapyApproachesPage() {
  return (
    <Layout>
      <MetaTags 
        title="Therapy Approaches & Methods | A Healthier You Counseling Center"
        description="Learn about evidence-based therapy approaches including CBT, mindfulness, and solution-focused therapy. Discover what qualities to look for in a therapist and common therapy goals."
      />
      
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Therapy Approaches & Methods</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding different therapy approaches can help you make informed decisions about your mental health care. Learn about evidence-based methods and what to look for in a therapist.
            </p>
          </div>
          
          <Tabs defaultValue="approaches" className="max-w-5xl mx-auto mb-16">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="approaches">Therapy Approaches</TabsTrigger>
              <TabsTrigger value="qualities">Therapist Qualities</TabsTrigger>
              <TabsTrigger value="goals">Common Therapy Goals</TabsTrigger>
            </TabsList>
            
            {/* Therapy Approaches Tab */}
            <TabsContent value="approaches" className="pt-6">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Top Psychotherapy Approaches in 2025</h2>
                <p className="text-lg text-gray-700 mb-6">
                  As mental health awareness continues to grow, several evidence-based therapy approaches have proven particularly effective for various concerns. Here are some of the most sought-after therapeutic methods:
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="bg-sage-100 p-2 rounded-full mr-4">
                        <Brain className="h-6 w-6 text-sage-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">Cognitive Behavioral Therapy (CBT)</h3>
                        <p className="text-sm text-sage-600 font-medium">Most widely used evidence-based approach</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">
                      CBT remains a cornerstone in psychotherapy, effectively addressing conditions like anxiety, depression, PTSD, and OCD. Studies indicate a 50% response rate for depression and sustained benefits over time.
                    </p>
                    <p className="text-gray-700">
                      This approach focuses on identifying and changing negative thought patterns that influence emotions and behaviors, providing practical tools for managing symptoms.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="bg-sage-100 p-2 rounded-full mr-4">
                        <Heart className="h-6 w-6 text-sage-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">Dialectical Behavior Therapy (DBT)</h3>
                        <p className="text-sm text-sage-600 font-medium">Excellent for emotional regulation</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">
                      Originally developed for borderline personality disorder, DBT is now widely used for emotional regulation, self-harm behaviors, and interpersonal issues.
                    </p>
                    <p className="text-gray-700">
                      While I don't personally provide DBT services, I maintain a network of trusted clinicians specializing in this approach and can provide referrals when this specialized treatment would be beneficial for your needs.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="bg-sage-100 p-2 rounded-full mr-4">
                        <Sparkles className="h-6 w-6 text-sage-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">Eye Movement Desensitization and Reprocessing (EMDR)</h3>
                        <p className="text-sm text-sage-600 font-medium">Highly effective for trauma</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">
                      EMDR is a structured therapy designed to alleviate distress associated with traumatic memories. It's especially effective for PTSD and has gained popularity among veterans and trauma survivors.
                    </p>
                    <p className="text-gray-700">
                      I don't personally provide EMDR therapy, but I can connect you with qualified EMDR practitioners in our professional network when this specialized approach would be most appropriate for your healing journey.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start mb-4">
                      <div className="bg-sage-100 p-2 rounded-full mr-4">
                        <Brain className="h-6 w-6 text-sage-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">Internal Family Systems (IFS)</h3>
                        <p className="text-sm text-sage-600 font-medium">Growing in popularity for complex issues</p>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4">
                      IFS focuses on understanding and harmonizing internal sub-personalities or "parts." It's particularly effective for trauma, anxiety, and depression.
                    </p>
                    <p className="text-gray-700">
                      This non-pathologizing approach helps clients identify different aspects of themselves, understand how these parts interact, and develop self-leadership to create internal harmony.
                    </p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Acceptance and Commitment Therapy (ACT)</h3>
                    <p className="text-gray-700">
                      ACT encourages individuals to accept their thoughts and feelings rather than fighting or feeling guilty for them. It's effective for anxiety, depression, and chronic pain, focusing on psychological flexibility and values-based action.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Mindfulness-Based Approaches</h3>
                    <p className="text-gray-700">
                      Mindfulness techniques help develop awareness of thoughts, feelings, and sensations without judgment. These practices enhance emotional regulation, reduce stress, and increase self-awareness, creating space between triggers and reactions.
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Solution-Focused Brief Therapy</h3>
                    <p className="text-gray-700">
                      This approach focuses on solutions rather than problems, identifying what's working and building on those strengths. It's goal-oriented and emphasizes creating concrete, meaningful change in the present and future.
                    </p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="bg-sage-50 p-6 rounded-lg mb-8">
                <div className="flex items-start">
                  <AlertCircle className="h-6 w-6 text-sage-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">A Note About Specialized Approaches</h3>
                    <p className="text-gray-700 mb-4">
                      While I'm knowledgeable about various therapeutic approaches, I focus my practice on the methods where I have the most expertise: Cognitive Behavioral Therapy (CBT), mindfulness-based approaches, and solution-focused therapy.
                    </p>
                    <p className="text-gray-700">
                      For specialized treatments like EMDR and DBT, I maintain a network of trusted colleagues who are certified in these approaches. If during our work together we determine that one of these specialized treatments would be beneficial, I'll provide a thoughtful referral to ensure you receive the most appropriate care for your specific needs.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-sage-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">My Integrative Approach</h3>
                <p className="text-gray-700 mb-4">
                  At A Healthier You Counseling Center, I draw from several evidence-based approaches, tailoring my methods to meet your specific needs and goals. My primary focus is on CBT, mindfulness-based approaches, and solution-focused therapy, with additional training in trauma-informed care.
                </p>
                <p className="text-gray-700">
                  I believe that no single approach works for everyone, which is why I customize treatment plans based on your unique situation, preferences, and goals. We'll work together to find the most effective strategies for your healing journey.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild className="bg-sage-600 hover:bg-sage-700">
                    <Link href="/about">
                      Learn More About My Approach
                    </Link>
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            {/* Therapist Qualities Tab */}
            <TabsContent value="qualities" className="pt-6">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Top Qualities Clients Seek in a Therapist</h2>
                <p className="text-lg text-gray-700 mb-6">
                  Research and client feedback highlight several key attributes that foster a supportive and effective therapeutic relationship. When choosing a therapist, consider looking for these important qualities:
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-sage-600 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Empathy and Active Listening</h3>
                        <p className="text-gray-700">
                          Clients value therapists who genuinely understand and resonate with their feelings. Active listening—where the therapist attentively hears and reflects on the client's words—helps in building trust and rapport, creating a foundation for effective therapy.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-sage-600 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Trustworthiness and Confidentiality</h3>
                        <p className="text-gray-700">
                          A strong sense of trust is fundamental to the therapeutic relationship. Clients need assurance that their disclosures remain confidential, fostering a safe space for open communication and vulnerability necessary for healing.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-sage-600 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Cultural Competence and Humility</h3>
                        <p className="text-gray-700">
                          Therapists who are aware of and respect diverse cultural backgrounds can better connect with clients. Cultural humility involves an ongoing commitment to self-evaluation and learning about different cultural perspectives, ensuring therapy is relevant and respectful.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-sage-600 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">Genuineness and Authenticity</h3>
                        <p className="text-gray-700">
                          Clients appreciate therapists who are real and transparent, as it encourages a more honest and open therapeutic relationship. Authenticity helps clients feel comfortable being themselves and sharing their true thoughts and feelings.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-sage-600 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Clear Communication</h3>
                        <p className="text-gray-700">
                          Effective therapists communicate clearly, providing insights and feedback that clients can understand and apply in their daily lives.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-sage-600 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Collaborative Goal Setting</h3>
                        <p className="text-gray-700">
                          Clients prefer therapists who work with them to set and pursue goals, ensuring that therapy aligns with their personal aspirations.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-sage-200">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-sage-600 mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Professionalism and Boundaries</h3>
                        <p className="text-gray-700">
                          Maintaining appropriate boundaries and a professional demeanor is crucial for creating a respectful and effective therapeutic environment.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="bg-sage-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">My Commitment to You</h3>
                <p className="text-gray-700 mb-4">
                  At A Healthier You Counseling Center, I strive to embody these qualities in every session. My approach is built on empathy, trust, cultural awareness, and clear communication. I believe in working collaboratively with you to set meaningful goals and create a safe, supportive space for your healing journey.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                  <AppointmentWidget />
                  <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50">
                    <Link href="/#testimonials">
                      Read Client Testimonials
                    </Link>
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            {/* Common Therapy Goals Tab */}
            <TabsContent value="goals" className="pt-6">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Common Therapy Goals Clients Pursue</h2>
                <p className="text-lg text-gray-700 mb-6">
                  People seek therapy for many different reasons. Understanding common therapy goals can help you clarify what you hope to achieve in your own therapeutic journey. Here are some of the most common goals clients pursue:
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <div className="bg-sage-50 p-6 rounded-lg mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Anxiety and Depression Management</h3>
                    <p className="text-gray-700 mb-4">
                      Many clients seek therapy to develop effective strategies for managing symptoms of anxiety and depression. This often includes:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Learning to identify and challenge negative thought patterns</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Developing personalized coping strategies for difficult moments</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Building resilience and emotional regulation skills</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Creating sustainable self-care practices</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-sage-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Self-Exploration and Personal Growth</h3>
                    <p className="text-gray-700 mb-4">
                      Many clients use therapy as a space for deeper self-understanding and personal development:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Gaining insights into personal behaviors and thought patterns</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Exploring values and life purpose</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Building self-esteem and confidence</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Developing greater self-compassion</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div>
                  <div className="bg-sage-50 p-6 rounded-lg mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Relationship Issues</h3>
                    <p className="text-gray-700 mb-4">
                      Improving relationships is another common goal in therapy, focusing on:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Enhancing communication skills</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Setting healthy boundaries</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Resolving ongoing conflicts</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Understanding relationship patterns</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="bg-sage-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Life Transitions and Trauma Recovery</h3>
                    <p className="text-gray-700 mb-4">
                      Many clients seek support during major life changes or after difficult experiences:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Navigating changes such as career shifts, moves, or relationship changes</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Processing grief and loss</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Healing from traumatic experiences in a safe environment</span>
                      </li>
                      <li className="flex items-start">
                        <ArrowRight className="h-5 w-5 text-sage-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span>Developing post-traumatic growth and resilience</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg border border-sage-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Your Unique Therapy Goals</h3>
                <p className="text-gray-700 mb-4">
                  While these common goals provide a framework, your therapy journey will be unique to you. At A Healthier You Counseling Center, we'll work together to identify your specific goals and create a personalized plan to help you achieve them.
                </p>
                <p className="text-gray-700 mb-4">
                  Whether you're seeking relief from specific symptoms, wanting to improve relationships, or looking for personal growth, therapy can provide the support and guidance you need on your journey.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                  <AppointmentWidget />
                  <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50">
                    <Link href="/#contact">
                      Contact Me to Discuss Your Goals
                    </Link>
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          {/* CTA Section */}
          <div className="bg-sage-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready to Start Your Healing Journey?</h3>
            <p className="text-gray-600 mb-6">
              Finding the right therapeutic approach and therapist is an important step toward better mental health. I'm here to answer your questions and help you determine if my approach aligns with your needs and goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppointmentWidget />
              <Button asChild className="bg-sage-600 hover:bg-sage-700 h-11 min-w-[180px]">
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
