
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, FileText, ExternalLink } from "lucide-react";
import Link from "next/link";
import AppointmentWidget from "@/components/scheduling/AppointmentWidget";

export default function MentalHealthAssessmentsPage() {
  const assessments = [
    {
      title: "Depression Screening (PHQ-9)",
      description: "The Patient Health Questionnaire (PHQ-9) is a 9-question tool that helps screen for the presence and severity of depression symptoms.",
      link: "https://www.mdcalc.com/calc/1725/phq9-patient-health-questionnaire9",
      time: "2-3 minutes"
    },
    {
      title: "Anxiety Screening (GAD-7)",
      description: "The Generalized Anxiety Disorder scale (GAD-7) is a 7-item questionnaire used to assess the severity of anxiety symptoms.",
      link: "https://www.mdcalc.com/calc/1726/gad7-general-anxiety-disorder7",
      time: "2-3 minutes"
    },
    {
      title: "Stress Assessment (PSS-10)",
      description: "The Perceived Stress Scale (PSS-10) measures the degree to which situations in your life are appraised as stressful.",
      link: "https://www.mindgarden.com/documents/PerceivedStressScale.pdf",
      time: "3-4 minutes"
    },
    {
      title: "Mental Health Screening (MHI-5)",
      description: "The Mental Health Inventory (MHI-5) is a brief 5-question assessment that screens for anxiety, depression, and general psychological distress.",
      link: "https://www.rand.org/health-care/surveys_tools/mos/36-item-short-form/survey-instrument.html",
      time: "1-2 minutes"
    },
    {
      title: "PTSD Screening (PC-PTSD-5)",
      description: "The Primary Care PTSD Screen (PC-PTSD-5) is a 5-item screening tool designed to identify individuals who may have post-traumatic stress disorder.",
      link: "https://www.ptsd.va.gov/professional/assessment/screens/pc-ptsd.asp",
      time: "1-2 minutes"
    },
    {
      title: "Alcohol Use Assessment (AUDIT-C)",
      description: "The Alcohol Use Disorders Identification Test (AUDIT-C) is a 3-question screening tool that can help identify persons who are hazardous drinkers or have active alcohol use disorders.",
      link: "https://www.mdcalc.com/calc/1730/auditc-alcohol-use-disorders-identification-test-consumption",
      time: "1 minute"
    }
  ];

  return (
    <Layout>
      <section className="py-16 bg-gradient-to-b from-sage-50 to-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[2000px]">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Mental Health Assessments</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Self-assessment tools to help you better understand your mental health. These screenings can provide valuable insights, but they are not a substitute for professional evaluation.
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <Card className="border-sage-200 bg-sage-50">
              <CardContent className="p-6">
                <div className="flex items-start">
                  <AlertCircle className="h-6 w-6 text-sage-600 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Important Disclaimer</h3>
                    <p className="text-gray-700">
                      These self-assessment tools are provided for educational purposes only and are not intended to replace professional mental health evaluation or treatment. The results are not diagnostic and should be discussed with a qualified mental health professional.
                    </p>
                    <p className="text-gray-700 mt-2">
                      If you're experiencing a mental health emergency, please call 988 (Suicide & Crisis Lifeline) or go to your nearest emergency room.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {assessments.map((assessment, index) => (
              <Card key={index} className="border-sage-200 hover:shadow-md transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <FileText className="h-6 w-6 text-sage-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900">{assessment.title}</h3>
                  </div>
                  <p className="text-gray-700 mb-4">{assessment.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Completion time: {assessment.time}</span>
                    <Button asChild variant="outline" className="border-sage-300 text-sage-700 hover:bg-sage-50">
                      <a href={assessment.link} target="_blank" rel="noopener noreferrer" className="flex items-center">
                        Take Assessment <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="max-w-4xl mx-auto mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">Understanding Your Results</h2>
            
            <Card className="border-sage-200 mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">What Do These Scores Mean?</h3>
                <p className="text-gray-700 mb-4">
                  Each assessment includes scoring guidelines that help interpret your results. Generally, higher scores indicate more severe symptoms or greater risk. However, many factors can influence your responses on any given day, including recent events, your current mood, and even how you interpret the questions.
                </p>
                <p className="text-gray-700">
                  Remember that these tools are designed to be sensitive rather than specific, meaning they may identify potential concerns that, upon professional evaluation, turn out not to be clinically significant.
                </p>
              </CardContent>
            </Card>

            <Card className="border-sage-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Next Steps</h3>
                <p className="text-gray-700 mb-4">
                  If your assessment results suggest you may be experiencing significant symptoms:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-4">
                  <li>Consider sharing your results with a mental health professional who can provide a comprehensive evaluation</li>
                  <li>Remember that these assessments are just one piece of information and don't tell your complete story</li>
                  <li>Be kind to yourself—seeking help is a sign of strength, not weakness</li>
                  <li>Explore the resources on this website for coping strategies and support options</li>
                </ul>
                <p className="text-gray-700">
                  If you'd like to discuss your results or explore treatment options, I'm here to help. You can schedule a consultation using the buttons below.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-sage-50 p-8 rounded-lg max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Ready for Professional Support?</h3>
            <p className="text-lg text-gray-700 mb-6">
              Self-assessment is a great first step, but working with a professional provides personalized guidance and support. I'm here to help you navigate your mental health journey.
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
