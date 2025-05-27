
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Working with Kevin at A Healthier You has been truly transformative. His compassionate approach and practical guidance helped me manage my anxiety in ways I never thought possible. I'm now equipped with tools that help me navigate daily challenges with confidence.",
      author: "Michael R.",
      avatar: "/images/testimonials/avatar-1.png",
      rating: 5
    },
    {
      quote: "After struggling with depression for years, I finally found the support I needed with Kevin. His approach was understanding yet direct, helping me develop practical strategies for managing my symptoms. I'm forever grateful for his expertise and guidance on my healing journey.",
      author: "Jennifer S.",
      avatar: "/images/testimonials/avatar-2.png",
      rating: 5
    },
    {
      quote: "Kevin's holistic approach made all the difference for me. He helped me understand how my anxiety was affecting different areas of my life, and worked with me to develop practical strategies for each. His telehealth option made it possible for me to get consistent help despite my busy schedule.",
      author: "David T.",
      avatar: "/images/testimonials/avatar-3.png",
      rating: 5
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Client Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from individuals who have experienced positive change through our work together at A Healthier You Counseling Center.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-sage-200 bg-sage-50 hover:shadow-md transition-all duration-300">
              <CardContent className="pt-6 relative">
                <div className="flex justify-center mb-6">
                  <svg width="45" height="36" className="text-sage-600 fill-current">
                    <path d="M13.415.001C6.07 5.185.887 13.681.887 23.041c0 7.632 4.608 12.096 9.936 12.096 5.04 0 8.784-4.032 8.784-8.784 0-4.752-3.312-8.208-7.632-8.208-.864 0-2.016.144-2.304.288.72-4.896 5.328-10.656 9.936-13.536L13.415.001zm24.768 0c-7.2 5.184-12.384 13.68-12.384 23.04 0 7.632 4.608 12.096 9.936 12.096 4.896 0 8.784-4.032 8.784-8.784 0-4.752-3.456-8.208-7.776-8.208-.864 0-1.872.144-2.16.288.72-4.896 5.184-10.656 9.792-13.536L38.183.001z"></path>
                  </svg>
                </div>
                <p className="text-gray-700 mb-6 italic text-center">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-sage-200 rounded-full flex items-center justify-center mr-3 text-sage-700 font-bold">
                      {testimonial.author.charAt(0)}
                    </div>
                    <p className="font-medium text-gray-900">— {testimonial.author}</p>
                  </div>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-sage-500 fill-current" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            Testimonials are from real clients with permission. Names have been changed to protect privacy.
          </p>
        </div>
      </div>
    </section>
  );
}
