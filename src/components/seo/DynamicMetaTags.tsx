
import React from "react";
import Head from "next/head";
import { siteConfig } from "@/config/siteConfig";

interface MetaTagsProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  structuredData?: Record<string, any>;
  children?: React.ReactNode;
}

/**
 * Enhanced meta tags component for improved SEO
 * 
 * @param title - Page title
 * @param description - Page description
 * @param keywords - Array of keywords
 * @param ogImage - Open Graph image URL
 * @param ogType - Open Graph content type
 * @param canonicalUrl - Canonical URL path (without domain)
 * @param noIndex - Whether to prevent search engines from indexing
 * @param structuredData - JSON-LD structured data
 * @param children - Additional head elements
 */
export default function DynamicMetaTags({
  title,
  description,
  keywords,
  ogImage,
  ogType = "website",
  canonicalUrl,
  noIndex = false,
  structuredData,
  children
}: MetaTagsProps) {
  // Use provided values or fall back to defaults from site config
  const metaTitle = title 
    ? `${title} | ${siteConfig.siteName}`
    : siteConfig.defaultTitle;
  
  const metaDescription = description || siteConfig.defaultDescription;
  const metaKeywords = keywords || siteConfig.defaultKeywords;
  
  // Construct canonical URL
  const fullCanonicalUrl = canonicalUrl 
    ? `${siteConfig.siteUrl}${canonicalUrl}` 
    : siteConfig.siteUrl;
  
  // Use provided OG image or default
  const ogImageUrl = ogImage || `${siteConfig.siteUrl}/og-image.jpg`;

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="keywords" content={metaKeywords.join(", ")} />
      
      {/* Performance and Mobile Optimization */}
      <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
      <meta name="theme-color" content="#ffffff" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      
      {/* Canonical Link */}
      <link rel="canonical" href={fullCanonicalUrl} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:site_name" content={siteConfig.siteName} />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonicalUrl} />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:creator" content="@ahycc_therapy" />
      
      {/* Robots */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <>
          <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
          <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
          <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        </>
      )}
      
      {/* Structured Data */}
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
      )}
      
      {/* Additional Meta Tags */}
      {children}
    </Head>
  );
}
