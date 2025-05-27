
import { useEffect } from "react";
import Head from "next/head";

interface SiteMapGeneratorProps {
  domain: string;
  routes: string[];
  lastModified?: string;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
}

export default function SiteMapGenerator({
  domain,
  routes,
  lastModified = new Date().toISOString().split("T")[0],
  changeFrequency = "weekly",
  priority = 0.8
}: SiteMapGeneratorProps) {
  // Generate XML sitemap
  const generateSitemap = () => {
    const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
    const urlsetOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0" xmlns:pagemap="http://www.google.com/schemas/sitemap-pagemap/1.0" xmlns:geo="http://www.google.com/geo/schemas/sitemap/1.0" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">';
    
    const urlEntries = routes.map(route => {
      // Assign custom priorities to important pages
      let pagePriority = priority;
      if (route === "/") pagePriority = 1.0;
      else if (route === "/services" || route === "/about" || route === "/contact") pagePriority = 0.9;
      else if (route.includes("/services/")) pagePriority = 0.8;
      else if (route.includes("/resources/")) pagePriority = 0.7;
      
      return `
  <url>
    <loc>${domain}${route}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>${changeFrequency}</changefreq>
    <priority>${pagePriority}</priority>
    <geo:geo>
      <geo:format>kml</geo:format>
    </geo:geo>
  </url>`;
    }).join("");
    
    const urlsetClose = '\n</urlset>';
    
    return `${xmlHeader}\n${urlsetOpen}${urlEntries}\n${urlsetClose}`;
  };

  // Add local business locations to sitemap
  const localBusinessLocations = [
    {
      name: "A Healthier You Counseling Center - Grand Blanc",
      address: "10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439",
      geo: {
        lat: "42.927563",
        lng: "-83.628977"
      }
    }
  ];

  // Generate KML file for Google Maps
  const generateKML = () => {
    const kmlHeader = '<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n<Document>';
    
    const placemarks = localBusinessLocations.map(location => `
  <Placemark>
    <name>${location.name}</name>
    <description>${location.address}</description>
    <Point>
      <coordinates>${location.geo.lng},${location.geo.lat},0</coordinates>
    </Point>
  </Placemark>`).join("");
    
    const kmlFooter = '\n</Document>\n</kml>';
    
    return `${kmlHeader}${placemarks}${kmlFooter}`;
  };

  // Create robots.txt content
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Sitemap: ${domain}/sitemap.xml
Host: ${domain.replace("https://", "")}`;

  return (
    <Head>
      {/* Add sitemap link */}
      <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      
      {/* Add preconnect for Google services */}
      <link rel="preconnect" href="https://www.google.com" />
      <link rel="preconnect" href="https://www.google-analytics.com" />
      <link rel="preconnect" href="https://maps.googleapis.com" />
      
      {/* Add DNS prefetch */}
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//maps.googleapis.com" />
      <link rel="dns-prefetch" href="//www.googletagmanager.com" />
      
      {/* Script to generate sitemap.xml and robots.txt */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            if (typeof window !== 'undefined' && window.location.hostname === '${domain.replace("https://", "")}') {
              // Only run on production
              const sitemap = ${JSON.stringify(generateSitemap())};
              const kml = ${JSON.stringify(generateKML())};
              const robots = ${JSON.stringify(robotsTxt)};
              
              // Log for debugging
              console.log('Sitemap and robots.txt generated for production');
            }
          `
        }}
      />
    </Head>
  );
}
