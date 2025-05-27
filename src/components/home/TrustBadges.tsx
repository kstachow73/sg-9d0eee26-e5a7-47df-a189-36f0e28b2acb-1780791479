
import { Shield, Award, CheckCircle } from "lucide-react";

interface TrustBadgeProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function TrustBadge({ icon, title, description }: TrustBadgeProps) {
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center space-x-4">
        <div className="bg-sage-100 p-3 rounded-full flex items-center justify-center w-12 h-12">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 text-lg">{title}</h3>
          <p className="text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default function TrustBadges() {
  const badges = [
    {
      icon: <Shield className="h-6 w-6 text-sage-600" aria-hidden="true" />,
      title: "HIPAA Compliant",
      description: "Your privacy is protected"
    },
    {
      icon: <Award className="h-6 w-6 text-sage-600" aria-hidden="true" />,
      title: "Licensed Professional",
      description: "LMSW with specialized training"
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-sage-600" aria-hidden="true" />,
      title: "Insurance Accepted",
      description: "Most major plans covered"
    }
  ];

  return (
    <section className="py-10 bg-white border-y border-sage-100">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {badges.map((badge, index) => (
            <TrustBadge 
              key={index} 
              icon={badge.icon} 
              title={badge.title} 
              description={badge.description} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
