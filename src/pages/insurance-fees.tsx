
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, FileCheck, HelpCircle, AlertCircle } from "lucide-react";
import Link from "next/link";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";

export default function InsuranceFeesPage() {
  const insuranceAccepted = [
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
    <Layout>
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Insurance & Fees</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Information about insurance coverage, self-pay options, and our fee structure to help you make informed decisions about your care.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <Card className="border-sage-200 overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-sage-100 p-4 rounded-full mr-4">
                    <CreditCard className="h-8 w-8 text-sage-600" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Insurance Coverage</h2>
                </div>

                <p className="text-lg text-gray-700 mb-6">
                  I accept many major insurance plans to make therapy as accessible as possible. If you don't see your insurance listed, please contact me to discuss your options.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">Insurance Plans Accepted</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                  {insuranceAccepted.map((insurance, index) => (
                    <div key={index} className="flex items-center">
                      <div className="h-2 w-2 rounded-full bg-sage-500 mr-2"></div>
                      <span className="text-gray-700">{insurance}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-sage-50 p-6 rounded-lg mb-6">
                  <div className="flex items-start">
                    <AlertCircle className="h-6 w-6 text-sage-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Important Insurance Information</h4>
                      <p className="text-gray-700">
                        Insurance coverage for mental health services varies by plan. I recommend contacting your insurance provider directly to verify your specific benefits, including:
                      </p>
                      <ul className="list-disc pl-5 mt-2 space-y-1 text-gray-700">
                        <li>Whether you need a referral from your primary care physician</li>
                        <li>Your deductible amount and how much has been met</li>
                        <li>Co-payment or co-insurance amounts for therapy sessions</li>
                        <li>Number of sessions covered per year</li>
                        <li>Any limitations on the types of services covered</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700">
                  For your convenience, we'll verify your insurance benefits before your first appointment, but it's always good to understand your coverage yourself as well.
                </p>
              </CardContent>
            </Card>

            <Card className="border-sage-200 overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-sage-100 p-4 rounded-full mr-4">
                    <FileCheck className="h-8 w-8 text-sage-600" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Fee Structure</h2>
                </div>

                <p className="text-lg text-gray-700 mb-6">
                  I strive to provide transparent pricing and flexible payment options to meet your needs.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">Standard Session Fees</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <span className="text-gray-700">Initial Assessment (60 minutes)</span>
                    <span className="font-semibold text-gray-900">$175</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <span className="text-gray-700">Individual Therapy (50 minutes)</span>
                    <span className="font-semibold text-gray-900">$150</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <span className="text-gray-700">Family Therapy (50 minutes)</span>
                    <span className="font-semibold text-gray-900">$165</span>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">Self-Pay Options</h3>
                <p className="text-gray-700 mb-4">
                  If you don't have insurance coverage or choose not to use it, I offer self-pay options. Payment is due at the time of service and can be made via credit card, HSA/FSA cards, or other electronic payment methods.
                </p>

                <div className="bg-sage-50 p-6 rounded-lg">
                  <div className="flex items-start">
                    <HelpCircle className="h-6 w-6 text-sage-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Sliding Scale Availability</h4>
                      <p className="text-gray-700">
                        I offer a limited number of sliding scale spots for clients experiencing financial hardship. Please contact me directly to discuss your situation and determine if you qualify for reduced fees.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="border-sage-200 overflow-hidden">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Frequently Asked Questions</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">What if I need to cancel my appointment?</h4>
                    <p className="text-gray-700">
                      I understand that circumstances may arise that require you to cancel or reschedule. Please provide at least 24 hours' notice to avoid a late cancellation fee of $75. This policy allows me to offer that time to another client who may be waiting for an appointment.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Do you offer superbills for out-of-network reimbursement?</h4>
                    <p className="text-gray-700">
                      Yes, if your insurance is out-of-network with my practice, I can provide a superbill that you can submit to your insurance company for potential reimbursement. The amount reimbursed will depend on your specific out-of-network benefits.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">What forms of payment do you accept?</h4>
                    <p className="text-gray-700">
                      I accept all major credit cards, HSA/FSA cards, and electronic payments. Payment is expected at the time of service unless other arrangements have been made.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 bg-sage-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Have Questions About Insurance or Fees?</h3>
            <p className="text-lg text-gray-700 mb-6">
              I'm happy to help you navigate insurance coverage and payment options. Contact me directly to discuss your specific situation.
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
