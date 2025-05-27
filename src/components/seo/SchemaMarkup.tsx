
import { SchemaData } from "@/types/schema";
import Head from "next/head";

interface SchemaMarkupProps {
  type: "Article" | "LocalBusiness" | "FAQPage" | "Service" | "Person" | "Review" | "WebSite" | "BreadcrumbList" | "Event";
  data: SchemaData;
}

/**
 * Component for adding structured data schema markup to pages
 * Generates JSON-LD schema for SEO and rich search results
 */
export default function SchemaMarkup({ type, data }: SchemaMarkupProps) {
  const generateSchema = () => {
    try {
      // Create a deep copy of the data to avoid modifying the original
      const schemaData = JSON.parse(JSON.stringify(data));
      
      // Ensure the @type property is set correctly
      if (!schemaData["@type"]) {
        schemaData["@type"] = type;
      }
      
      const baseSchema = {
        "@context": "https://schema.org",
        ...schemaData
      };

      return JSON.stringify(baseSchema, null, 2);
    } catch (error) {
      console.error("Error generating schema markup:", error);
      return "";
    }
  };

  const schemaString = generateSchema();
  if (!schemaString) return null;

  // Use a stable key based on the type and a hash of the data
  const stableKey = `schema-${type}-${Object.keys(data).length}`;

  return (
    <Head>
      <script
        key={stableKey}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaString }}
      />
    </Head>
  );
}
