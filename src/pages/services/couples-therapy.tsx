
import Layout from "@/components/layout/Layout";
import { ServiceData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function CouplesTherapyPage() {
  const serviceSchema: ServiceData = {
    "@type": "Service",
    name: "Couples Therapy & Relationship Counseling",
    provider: {
      "@type": "Person",
      name: "Kevin B. Stachowiak"
    },
    description: "Specialized couples therapy and relationship counseling services in Grand Blanc, Michigan. Helping couples improve communication, resolve conflicts, and strengthen their relationships.",
    audience: "Couples, partners, and individuals with relationship concerns",
    serviceType: "Mental Health Therapy",
    areaServed: "Grand Blanc, Michigan and surrounding areas"
  };

  return (
    <Layout>
      <SchemaMarkup type="Service" data={serviceSchema} />
      {/* Rest of the page content */}
    </Layout>
  );
}
