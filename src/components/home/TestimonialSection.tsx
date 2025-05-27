
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Star } from "lucide-react";

export default function TestimonialSection() {
  return (
    <section className="py-16 bg-sage-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What My Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Read about the experiences of individuals who have worked with me on their mental health journey.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-sage-200">
            <div className="flex mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <blockquote className="text-gray-700 italic mb-4">
              "Kevin has been incredibly helpful in my journey with anxiety. His approach is compassionate and practical. I've learned techniques that I use daily to manage my symptoms."
            </blockquote>
            <p className="font-medium">— Jane D.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-sage-200">
            <div className="flex mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <blockquote className="text-gray-700 italic mb-4">
              "I've made tremendous progress in therapy at A Healthier You. The LGBTQ+ affirming environment made me feel safe from day one. Kevin truly understands the unique challenges we face."
            </blockquote>
            <p className="font-medium">— Michael S.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-sage-200">
            <div className="flex mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <blockquote className="text-gray-700 italic mb-4">
              "The telehealth sessions have been a game-changer for me. I get the same quality care without having to commute. Kevin makes the virtual environment feel just as comfortable and supportive."
            </blockquote>
            <p className="font-medium">— Rebecca T.</p>
          </div>
        </div>
        
        <div className="text-center">
          <Button 
            asChild 
            variant="outline" 
            className="border-sage-400 text-sage-700 hover:bg-sage-50"
          >
            <Link href="/testimonials">
              Read More Client Stories
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
