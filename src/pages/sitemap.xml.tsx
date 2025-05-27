
import { GetServerSideProps } from "next";
import { siteConfig } from "@/config/siteConfig";

const Sitemap = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const baseUrl = "https://ahycc.com";
  
  // Define all routes
  const routes = [
    "/",
    "/about",
    "/services",
    "/services/depression-anxiety",
    "/services/transgender-care",
    "/telehealth",
    "/therapy-approaches",
    "/resources",
    "/resources/michigan",
    "/blog",
    "/insurance-fees",
    "/new-clients",
    "/faq",
    "/mental-health-assessments",
    "/contact",
    "/privacy-policy",
    "/terms-of-service"
  ];
  
  // Generate sitemap XML
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${routes
        .map((route) => {
          // Determine priority and change frequency based on route
          let priority = "0.7";
          let changefreq = "monthly";
          
          if (route === "/") {
            priority = "1.0";
            changefreq = "weekly";
          } else if (route.startsWith("/services") || route === "/about") {
            priority = "0.8";
            changefreq = "monthly";
          } else if (route === "/blog") {
            priority = "0.9";
            changefreq = "weekly";
          }
          
          return `
            <url>
              <loc>${baseUrl}${route}</loc>
              <lastmod>${new Date().toISOString()}</lastmod>
              <changefreq>${changefreq}</changefreq>
              <priority>${priority}</priority>
            </url>
          `;
        })
        .join("")}
    </urlset>
  `;
  
  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();
  
  return {
    props: {},
  };
};

export default Sitemap;
