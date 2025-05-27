
import Layout from "@/components/layout/Layout";
import { ServiceData } from "@/types/schema";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export default function TransgenderCarePage() {
  const serviceSchema: ServiceData = {
    "@type": "Service",
    name: "LGBTQ+ Affirming Therapy & Transgender Care",
    provider: {
      "@type": "Person",
      name: "Kevin B. Stachowiak"
    },
    description: "Specialized LGBTQ+ affirming therapy and transgender care services in Grand Blanc, Michigan. Providing a safe, supportive environment for gender identity exploration, transition support, and mental health care.",
    audience: "LGBTQ+ individuals, transgender and non-binary people",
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
