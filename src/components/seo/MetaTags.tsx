
import Head from "next/head";

interface MetaTagsProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  keywords?: string;
  author?: string;
  location?: string;
}

export default function MetaTags({
  title,
  description,
  canonicalUrl,
  ogImage = "/images/og-image.jpg",
  ogType = "website",
  twitterCard = "summary_large_image",
  keywords = "therapy Grand Blanc, therapist Genesee County, mental health Michigan, depression therapy, anxiety counseling, Kevin Stachowiak therapist, LMSW Grand Blanc, counseling 48439",
  author = "Kevin B. Stachowiak, MSW, LMSW",
  location = "Grand Blanc, Michigan"
}: MetaTagsProps) {
  const siteUrl = "https://ahycc.com";
  const fullCanonicalUrl = canonicalUrl ? `${siteUrl}${canonicalUrl}` : siteUrl;
  const fullOgImageUrl = ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`;
  
  // Enhanced title with location if not already included
  const enhancedTitle = title.includes(location) ? title : `${title} | ${location}`;
  
  return (
    <Head>
      <title>{enhancedTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <link rel="canonical" href={fullCanonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={enhancedTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullOgImageUrl} />
      <meta property="og:site_name" content="A Healthier You Counseling Center" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:street-address" content="10751 S. Saginaw Street, Suite L" />
      <meta property="og:locality" content="Grand Blanc" />
      <meta property="og:region" content="MI" />
      <meta property="og:postal-code" content="48439" />
      <meta property="og:country-name" content="US" />
      
      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:url" content={fullCanonicalUrl} />
      <meta name="twitter:title" content={enhancedTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullOgImageUrl} />
      
      {/* Additional SEO tags */}
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      
      {/* Geo tags */}
      <meta name="geo.region" content="US-MI" />
      <meta name="geo.placename" content="Grand Blanc" />
      <meta name="geo.position" content="42.927563;-83.628977" />
      <meta name="ICBM" content="42.927563, -83.628977" />
      
      {/* Local business tags */}
      <meta name="business:contact_data:street_address" content="10751 S. Saginaw Street, Suite L" />
      <meta name="business:contact_data:locality" content="Grand Blanc" />
      <meta name="business:contact_data:region" content="MI" />
      <meta name="business:contact_data:postal_code" content="48439" />
      <meta name="business:contact_data:country_name" content="US" />
      <meta name="business:contact_data:phone_number" content="+18662272708" />
      <meta name="business:contact_data:website" content="https://ahycc.com" />
      
      {/* Mobile-specific */}
      <meta name="format-detection" content="telephone=yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="A Healthier You Counseling Center" />
    </Head>
  );
}
