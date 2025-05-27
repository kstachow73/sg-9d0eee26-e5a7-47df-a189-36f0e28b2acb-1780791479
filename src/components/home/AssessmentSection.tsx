
import dynamic from "next/dynamic";
import ClientOnly from "@/components/ClientOnly";

const QuickAssessment = dynamic(() => import("@/components/assessments/QuickAssessment"), { ssr: false });

export default function AssessmentSection() {
  return (
    <section className="py-20 bg-sage-50">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How Are You Feeling Today?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Take this quick assessment to check in with your mental health and see if you might benefit from additional support.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-sage-100">
          <ClientOnly>
            <QuickAssessment />
          </ClientOnly>
        </div>
      </div>
    </section>
  );
}
