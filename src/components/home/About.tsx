
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Meet Kevin B. Stachowiak, LMSW</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Licensed Masters Social Worker providing compassionate, evidence-based therapy in Grand Blanc, Michigan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <div className="flex flex-col items-center">
            <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-sage-100 shadow-lg mb-8 relative">
              <Image 
                src="/portrait-bottom-right-maspdqw7.png"
                alt="Kevin B. Stachowiak, MSW, LMSW"
                fill
                sizes="320px"
                className="object-cover object-center"
                priority
              />
            </div>
            
            <div className="bg-sage-50 p-6 rounded-lg text-center max-w-md">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Kevin B. Stachowiak</h3>
              <p className="text-lg text-sage-600 font-medium mb-3">MSW, LMSW</p>
              <p className="text-gray-600">Licensed Masters Social Worker</p>
              <p className="text-gray-600">Grand Blanc, Michigan</p>
            </div>
          </div>
          
          <div>
            <blockquote className="text-2xl text-gray-700 italic mb-8 leading-relaxed border-l-4 border-sage-200 pl-6">
              "My goal is to help you not only overcome your current challenges but to develop the resilience and skills that allow you to truly thrive in all aspects of your life."
            </blockquote>
            
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                At A Healthier You Counseling Center, I believe in <span className="text-sage-600 font-semibold">empowering you to thrive, not just survive</span>. My approach to therapy is centered on helping you develop the skills and insights needed to overcome challenges and build a more fulfilling life.
              </p>
              
              <p>
                I bring extensive experience in treating depression, anxiety, trauma, and relationship issues. My approach combines evidence-based techniques with compassionate, client-centered care, creating a safe, affirming space for all clients, regardless of background, identity, or life circumstances.
              </p>
              
              <p>
                Whether you're struggling with depression, anxiety, relationship issues, or life transitions, I'm here to support your journey toward mental wellness and personal growth. I specialize in LGBTQ+ affirming care and provide a warm, non-judgmental environment where you can explore your concerns and work toward meaningful change.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-sage-50 p-8 rounded-xl border border-sage-200 shadow-sm mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">My Therapeutic Approach</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Evidence-Based Methods</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm">✓</span>
                  <span>Cognitive Behavioral Therapy (CBT)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm">✓</span>
                  <span>Mindfulness-Based Approaches</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm">✓</span>
                  <span>Solution-Focused Brief Therapy</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm">✓</span>
                  <span>Trauma-Informed Care</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Specialized Services</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm">✓</span>
                  <span>Depression & Anxiety Treatment</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm">✓</span>
                  <span>LGBTQ+ Affirming Care</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm">✓</span>
                  <span>Gender-Affirming Therapy</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-sage-100 text-sage-800 rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 text-sm">✓</span>
                  <span>Telehealth Services</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button asChild size="lg" className="bg-sage-600 hover:bg-sage-700 text-white h-14 px-10 text-lg font-medium">
              <Link href="/about">
                Read My Full Bio & Approach
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-sage-400 text-sage-700 hover:bg-sage-50 h-14 px-10 text-lg font-medium">
              <Link href="/services">
                View My Services
              </Link>
            </Button>
          </div>
          
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ready to begin your journey toward healing and growth? I'm here to provide the support and guidance you need in a safe, affirming environment.
          </p>
        </div>
      </div>
    </section>
  );
}
