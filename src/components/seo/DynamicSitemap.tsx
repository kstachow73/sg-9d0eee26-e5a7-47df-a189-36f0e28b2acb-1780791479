
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/siteConfig";

interface SitemapProps {
  domain?: string;
  routes?: string[];
  excludeRoutes?: string[];
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
  lastmod?: string;
}

/**
 * Dynamic sitemap generator that creates XML sitemap based on actual routes
 * Automatically includes all pages and can exclude specific routes
 */
export default function DynamicSitemap({
  domain = siteConfig.url,
  routes,
  excludeRoutes = [],
  changefreq = "weekly",
  priority = 0.8,
  lastmod = new Date().toISOString()
}: SitemapProps) {
  const [sitemapXml, setSitemapXml] = useState<string>("");
  
  // Generate sitemap XML
  useEffect(() => {
    // Remove trailing slash from domain if present
    const normalizedDomain = domain.endsWith("/") ? domain.slice(0, -1) : domain;
    
    // Start XML
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    
    // Add homepage with highest priority
    xml += '  <url>\n';
    xml += `    <loc>${normalizedDomain}/</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += '    <changefreq>daily</changefreq>\n';
    xml += '    <priority>1.0</priority>\n';
    xml += '  </url>\n';
    
    // Add all routes
    if (routes && routes.length > 0) {
      routes.forEach(route => {
        // Skip excluded routes and homepage (already added)
        if (excludeRoutes.includes(route) || route === "/") {
          return;
        }
        
        // Normalize route (ensure it starts with /)
        const normalizedRoute = route.startsWith("/") ? route : `/${route}`;
        
        // Calculate route-specific priority (deeper routes get lower priority)
        const routeDepth = normalizedRoute.split("/").filter(Boolean).length;
        const routePriority = Math.max(0.1, priority - (routeDepth - 1) * 0.1).toFixed(1);
        
        // Add URL entry
        xml += '  <url>\n';
        xml += `    <loc>${normalizedDomain}${normalizedRoute}</loc>\n`;
        xml += `    <lastmod>${lastmod}</lastmod>\n`;
        xml += `    <changefreq>${changefreq}</changefreq>\n`;
        xml += `    <priority>${routePriority}</priority>\n`;
        xml += '  </url>\n';
      });
    }
    
    // Close XML
    xml += '</urlset>';
    
    setSitemapXml(xml);
  }, [domain, routes, excludeRoutes, changefreq, priority, lastmod]);
  
  return (
    <div data-testid="sitemap-generator" style={{ display: 'none' }}>
      {/* This component doesn't render anything visible */}
      {/* The sitemap XML is available in the sitemapXml state variable */}
      {/* In a real implementation, this would be used in getServerSideProps or API route */}
    </div>
  );
}
