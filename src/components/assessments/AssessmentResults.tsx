
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle, Info, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ResourceLink {
  label: string;
  url: string;
}

interface ResultCategory {
  title: string;
  description: string;
  recommendations: string[];
  resourceLinks: ResourceLink[];
}

interface AssessmentResultsProps {
  totalScore: number;
  resultCategory: ResultCategory;
  michiganSpecificScore: number;
  onReset: () => void;
}

export default function AssessmentResults({
  totalScore,
  resultCategory,
  michiganSpecificScore,
  onReset
}: AssessmentResultsProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <h3 className="text-xl md:text-2xl text-gray-900 font-medium">
          {resultCategory.title}
        </h3>
        {totalScore <= 5 ? (
          <CheckCircle className="ml-2 h-5 w-5 text-green-500" />
        ) : totalScore <= 10 ? (
          <Info className="ml-2 h-5 w-5 text-blue-500" />
        ) : (
          <AlertCircle className="ml-2 h-5 w-5 text-sage-500" />
        )}
      </div>
      
      <p className="text-gray-700">
        {resultCategory.description}
      </p>
      
      {michiganSpecificScore >= 2 && (
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <h4 className="font-medium text-blue-800 mb-2">Michigan Winter Blues Note</h4>
          <p className="text-blue-700 text-sm">
            You indicated that Michigan's winter months affect your mood. This could be related to Seasonal Affective Disorder (SAD), which is common in northern regions with limited winter sunlight. Consider exploring our Michigan-specific resources for seasonal mood changes.
          </p>
          <Link href="/resources/seasonal-depression" className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-2 inline-block">
            Learn about managing seasonal mood changes →
          </Link>
        </div>
      )}
      
      <div>
        <h4 className="font-medium text-gray-900 mb-3">Recommendations:</h4>
        <ul className="space-y-2">
          {resultCategory.recommendations.map((rec, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{rec}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <h4 className="font-medium text-gray-900 mb-3">Helpful Resources:</h4>
        <div className="space-y-2">
          {resultCategory.resourceLinks.map((link, index) => (
            <Button 
              key={index}
              asChild
              variant="outline" 
              className="w-full justify-start border-sage-200 hover:bg-sage-50 text-sage-700"
            >
              <Link href={link.url}>
                {link.label}
                <ArrowRight className="ml-auto h-4 w-4" />
              </Link>
            </Button>
          ))}
        </div>
      </div>
      
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm text-gray-600">
        <p className="font-medium text-gray-800 mb-1">Important Note:</p>
        <p>
          This assessment is not a diagnostic tool and does not replace professional evaluation. 
          If you're experiencing distress, please reach out to a mental health professional.
        </p>
      </div>
      
      <div className="flex justify-between pt-6">
        <Button
          variant="outline"
          onClick={onReset}
          className="border-sage-300 text-sage-700 hover:bg-sage-50"
        >
          Take Assessment Again
        </Button>
        
        <Button 
          className="bg-sage-600 hover:bg-sage-700"
          onClick={() => window.open("https://portal.monarchtherapy.com/", "_blank", "noopener,noreferrer")}
        >
          Schedule a Consultation
        </Button>
      </div>
    </div>
  );
}
