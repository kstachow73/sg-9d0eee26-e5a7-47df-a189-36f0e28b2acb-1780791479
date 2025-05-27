// START: therapy-journey-timeline-animation
import { useState, useEffect, useRef } from "react";
import { CheckCircle, Circle, ArrowRight, Heart, Brain, Target, Sparkles } from "lucide-react";

interface TimelineStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  duration: string;
  details: string[];
}

interface TherapyJourneyTimelineProps {
  autoProgress?: boolean;
  progressInterval?: number;
}

export default function TherapyJourneyTimeline({ 
  autoProgress = false,
  progressInterval = 3000 
}: TherapyJourneyTimelineProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressTimerRef = useRef<NodeJS.Timeout>();

  const journeySteps: TimelineStep[] = [
    {
      id: 1,
      title: "Initial Consultation",
      description: "We begin with understanding your unique story and goals",
      icon: <Heart className="h-6 w-6" />,
      duration: "50 minutes",
      details: [
        "Comprehensive intake assessment",
        "Discussion of your concerns and goals",
        "Treatment plan development",
        "Questions about our approach"
      ]
    },
    {
      id: 2,
      title: "Building Foundation",
      description: "Establishing trust and developing coping strategies",
      icon: <Brain className="h-6 w-6" />,
      duration: "2-4 sessions",
      details: [
        "Therapeutic relationship building",
        "Initial coping skill development",
        "Understanding thought patterns",
        "Safety planning if needed"
      ]
    },
    {
      id: 3,
      title: "Active Treatment",
      description: "Working through challenges with evidence-based techniques",
      icon: <Target className="h-6 w-6" />,
      duration: "8-16 sessions",
      details: [
        "Cognitive behavioral therapy techniques",
        "Trauma processing if applicable",
        "Skill practice and refinement",
        "Progress monitoring and adjustment"
      ]
    },
    {
      id: 4,
      title: "Integration & Growth",
      description: "Applying new skills and preparing for independence",
      icon: <Sparkles className="h-6 w-6" />,
      duration: "4-8 sessions",
      details: [
        "Real-world application of skills",
        "Relapse prevention planning",
        "Building support networks",
        "Celebrating progress and growth"
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          
          // Track timeline view
          if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'therapy_journey_viewed', {
              event_category: 'engagement',
              event_label: 'timeline_animation'
            });
          }
        }
      },
      { threshold: 0.3 }
    );

    if (timelineRef.current) {
      observer.observe(timelineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && autoProgress) {
      progressTimerRef.current = setInterval(() => {
        setActiveStep(prev => {
          const nextStep = (prev + 1) % journeySteps.length;
          if (nextStep === 0) {
            setCompletedSteps([]);
          } else {
            setCompletedSteps(prevCompleted => [...prevCompleted, prev]);
          }
          return nextStep;
        });
      }, progressInterval);
    }

    return () => {
      if (progressTimerRef.current) {
        clearInterval(progressTimerRef.current);
      }
    };
  }, [isVisible, autoProgress, progressInterval, journeySteps.length]);

  const handleStepClick = (stepIndex: number) => {
    setActiveStep(stepIndex);
    setCompletedSteps(Array.from({ length: stepIndex }, (_, i) => i));
    
    // Track step interaction
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'therapy_journey_step_clicked', {
        event_category: 'engagement',
        event_label: journeySteps[stepIndex].title,
        step_number: stepIndex + 1
      });
    }
  };

  const getStepStatus = (stepIndex: number) => {
    if (completedSteps.includes(stepIndex)) return 'completed';
    if (stepIndex === activeStep) return 'active';
    return 'upcoming';
  };

  return (
    <div ref={timelineRef} className="py-16 bg-gradient-to-b from-sage-50 to-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-sage-800 mb-4">
            Your Therapy Journey
          </h2>
          <p className="text-lg text-sage-600 max-w-2xl mx-auto">
            Every healing journey is unique. Here's what you can expect as we work together 
            toward your mental health goals.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-sage-200"></div>
          
          {/* Animated progress line */}
          <div 
            className="absolute left-8 top-0 w-0.5 bg-sage-600 transition-all duration-1000 ease-out"
            style={{ 
              height: isVisible ? `${(activeStep + 1) * 25}%` : '0%' 
            }}
          ></div>

          {/* Timeline steps */}
          <div className="space-y-8">
            {journeySteps.map((step, index) => {
              const status = getStepStatus(index);
              const isActive = status === 'active';
              const isCompleted = status === 'completed';
              
              return (
                <div
                  key={step.id}
                  className={`relative flex items-start cursor-pointer transition-all duration-500 ${
                    isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                  }`}
                  style={{ 
                    transitionDelay: `${index * 200}ms` 
                  }}
                  onClick={() => handleStepClick(index)}
                >
                  {/* Step indicator */}
                  <div className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-4 transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-sage-600 border-sage-600 text-white' 
                      : isActive 
                        ? 'bg-white border-sage-600 text-sage-600 shadow-lg scale-110' 
                        : 'bg-white border-sage-300 text-sage-400'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="h-8 w-8" />
                    ) : (
                      <div className={`transition-all duration-300 ${isActive ? 'scale-110' : ''}`}>
                        {step.icon}
                      </div>
                    )}
                  </div>

                  {/* Step content */}
                  <div className={`ml-8 flex-1 transition-all duration-300 ${
                    isActive ? 'transform scale-105' : ''
                  }`}>
                    <div className={`bg-white rounded-lg p-6 shadow-md border-2 transition-all duration-300 ${
                      isActive 
                        ? 'border-sage-600 shadow-xl' 
                        : 'border-sage-200 hover:border-sage-300'
                    }`}>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className={`text-xl font-semibold transition-colors duration-300 ${
                          isActive ? 'text-sage-800' : 'text-sage-700'
                        }`}>
                          {step.title}
                        </h3>
                        <span className="text-sm text-sage-500 bg-sage-100 px-3 py-1 rounded-full">
                          {step.duration}
                        </span>
                      </div>
                      
                      <p className="text-sage-600 mb-4">
                        {step.description}
                      </p>
                      
                      {/* Step details - shown when active */}
                      <div className={`transition-all duration-500 overflow-hidden ${
                        isActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <ul className="space-y-2">
                          {step.details.map((detail, detailIndex) => (
                            <li 
                              key={detailIndex}
                              className={`flex items-center text-sm text-sage-600 transition-all duration-300 ${
                                isActive ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                              }`}
                              style={{ 
                                transitionDelay: `${detailIndex * 100}ms` 
                              }}
                            >
                              <ArrowRight className="h-4 w-4 text-sage-400 mr-2 flex-shrink-0" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to action */}
        <div className={`text-center mt-12 transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: '800ms' }}>
          <p className="text-sage-600 mb-6">
            Ready to begin your healing journey? Every step forward is progress.
          </p>
          <button
            onClick={() => window.open('https://ahealthieryoucounselingcenter.clientsecure.me', '_blank')}
            className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Start Your Journey Today
          </button>
        </div>
      </div>
    </div>
  );
}
