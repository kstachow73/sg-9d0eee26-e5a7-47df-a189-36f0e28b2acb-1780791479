
"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Calendar, Phone } from "lucide-react";
import ClientOnlyWithFallback from "@/components/ClientOnlyWithFallback";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

export default function Hero() {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const handleScheduleClick = useCallback(() => {
    if (typeof window !== "undefined") {
      window.open("https://ahealthieryoucounselingcenter.clientsecure.me", "_blank", "noopener,noreferrer");
    }
  }, []);

  return (
    <section 
      className="relative overflow-hidden bg-gradient-to-b from-sage-50 to-white"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#6d8a6d_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px] relative z-10">
        <div className="py-16 md:py-20 lg:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 
                id="hero-heading" 
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 mb-6 leading-tight"
              >
                Take Your First Step Toward <span className="text-sage-600 relative">
                  Healing and Growth
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-sage-200 opacity-70"></span>
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-sage-700 font-semibold mb-8 text-center">
                "helping you to thrive, not just survive"
              </p>
              
              <p className="text-lg text-gray-700 mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed">
                Finding relief from anxiety, depression, or relationship challenges starts here. Compassionate, evidence-based therapy tailored to your unique needs in Grand Blanc, Michigan.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
                <ClientOnlyWithFallback
                  fallback={
                    <Button 
                      size="lg" 
                      className="bg-sage-600 hover:bg-sage-700 text-white h-14 px-8 text-lg font-medium shadow-lg"
                      aria-label="Schedule an appointment"
                    >
                      Schedule Consultation
                    </Button>
                  }
                >
                  <Button 
                    size="lg" 
                    className="bg-sage-600 hover:bg-sage-700 text-white h-14 px-8 text-lg font-medium shadow-lg transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
                    onClick={handleScheduleClick}
                    aria-label="Schedule an appointment"
                  >
                    <Calendar className="mr-3 h-6 w-6" aria-hidden="true" />
                    <span>Schedule Consultation</span>
                  </Button>
                </ClientOnlyWithFallback>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-sage-400 text-sage-700 hover:bg-sage-50 h-14 px-8 text-lg font-medium group"
                  asChild
                >
                  <Link href="/services" aria-label="Learn more about my therapy services">
                    <span>See How I Can Help</span>
                    <ArrowRight className="ml-3 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                <a 
                  href="tel:+18662272708"
                  className="flex items-center px-6 py-3 rounded-full bg-white shadow-sm border border-sage-200 text-sage-700 hover:bg-sage-50 transition-colors"
                  aria-label="Call me at 866-227-2708"
                >
                  <Phone className="h-5 w-5 mr-3" aria-hidden="true" />
                  <span className="font-medium text-lg">(866) 227-2708</span>
                </a>
                
                <div className="flex items-center px-6 py-3 rounded-full bg-white shadow-sm border border-sage-200">
                  <span className="text-base text-gray-600">
                    <span className="font-medium text-sage-700">LGBTQ+</span> Affirming Care
                  </span>
                </div>
              </div>
            </div>
            
            <div className="relative h-[450px] md:h-[500px] lg:h-[550px] rounded-xl overflow-hidden shadow-2xl">
              <ClientOnlyWithFallback
                fallback={
                  <div className="w-full h-full bg-sage-100 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full bg-sage-200 mx-auto mb-4 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-sage-300"></div>
                      </div>
                      <p className="text-sage-700 font-medium">Professional Therapy Office</p>
                      <p className="text-sage-600 text-sm">Grand Blanc, Michigan</p>
                    </div>
                  </div>
                }
              >
                {isClient && (
                  <div className="w-full h-full relative">
                    <Image
                      src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                      alt="Professional therapy office environment with comfortable seating and calming atmosphere in Grand Blanc, Michigan"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sage-900/40 via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 right-8">
                      <div className="bg-white/95 backdrop-blur-sm p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Comfortable, Confidential Environment</h3>
                        <p className="text-gray-700 mb-3">
                          A welcoming therapeutic space designed to support your healing and personal growth journey.
                        </p>
                        <div className="flex items-center text-sm text-gray-600">
                          <span className="font-medium">Located in Grand Blanc, MI</span>
                          <span className="mx-2">•</span>
                          <span>In-Person & Telehealth Available</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </ClientOnlyWithFallback>
              
              <div className="absolute top-0 right-0 w-24 h-24" aria-hidden="true">
                <div className="absolute top-0 right-0 w-full h-full bg-sage-500 opacity-70"
                     style={{ clipPath: "polygon(100% 0, 0 0, 100% 100%)" }}></div>
                <div className="absolute top-0 right-0 w-full h-full bg-sage-600 opacity-70"
                     style={{ clipPath: "polygon(100% 0, 30% 0, 100% 70%)" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-16 bg-white" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }} aria-hidden="true"></div>
      <div className="absolute -bottom-12 right-0 w-48 h-48 bg-sage-100 rounded-full opacity-20 blur-3xl" aria-hidden="true"></div>
      <div className="absolute -top-12 left-0 w-64 h-64 bg-sage-200 rounded-full opacity-10 blur-3xl" aria-hidden="true"></div>
    </section>
  );
}
