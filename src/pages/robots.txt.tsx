
import { GetServerSideProps } from "next";
import { siteConfig } from "@/config/siteConfig";

const RobotsTxt: React.FC = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  // Generate robots.txt content
  const domain = siteConfig.url.endsWith("/") ? siteConfig.url.slice(0, -1) : siteConfig.url;
  
  const robotsTxt = `# robots.txt for ${domain}
User-agent: *
Allow: /

# Sitemaps
Sitemap: ${domain}/sitemap.xml

# Disallow admin and private areas
Disallow: /admin/
Disallow: /private/
Disallow: /api/

# Crawl delay for specific bots
User-agent: AhrefsBot
Crawl-delay: 10

User-agent: SemrushBot
Crawl-delay: 10
`;

  // Set response headers
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
  res.write(robotsTxt);
  res.end();
  
  return {
    props: {},
  };
};

export default RobotsTxt;
