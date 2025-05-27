
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function InsuranceSection() {
  const insuranceProviders = [
    "Blue Cross Blue Shield", 
    "Blue Care Network", 
    "Aetna", 
    "Cigna", 
    "United Healthcare", 
    "Medicare", 
    "Meridian", 
    "Optum", 
    "Beacon Health Options", 
    "McLaren Health Plan"
  ];

  return (
    <section className="py-20 bg-sage-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Insurance Plans Accepted</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We work with most major insurance providers to make therapy accessible.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
          {insuranceProviders.map((insurance, index) => (
            <Card 
              key={index} 
              className="border-sage-200 bg-white h-24 flex items-center justify-center hover:shadow-md transition-shadow duration-300"
            >
              <CardContent className="p-4 flex items-center justify-center h-full w-full">
                <span className="font-medium text-gray-800 text-center">{insurance}</span>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <Button 
            asChild 
            variant="outline" 
            className="bg-white border-sage-300 text-sage-700 hover:bg-sage-50 h-12 px-8 text-base font-medium"
          >
            <Link href="/insurance-fees">
              View Insurance & Fees Details
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
