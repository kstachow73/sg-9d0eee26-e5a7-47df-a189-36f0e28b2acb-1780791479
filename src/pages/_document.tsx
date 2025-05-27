
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta name="author" content="Kevin B. Stachowiak, MSW, LMSW" />
        <meta name="publisher" content="A Healthier You Counseling Center" />
        
        <link rel="canonical" href="https://ahycc.com" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/manifest.json" />
        
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
        
        <meta name="theme-color" content="#059669" />
        <meta name="msapplication-TileColor" content="#059669" />
        
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="Strict-Transport-Security" content="max-age=31536000; includeSubDomains" />
        <meta httpEquiv="Content-Security-Policy" content="script-src 'self' 'unsafe-inline' 'unsafe-eval' https://apis.google.com https://maps.googleapis.com https://ahealthieryoucounselingcenter.clientsecure.me https://www.googletagmanager.com https://connect.facebook.net; object-src 'none'; base-uri 'self';" />
        
        <meta property="og:site_name" content="A Healthier You Counseling Center" />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:site" content="@ahycc" />
        <meta name="twitter:creator" content="@kevinstachowiak" />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "A Healthier You Counseling Center",
              "url": "https://ahycc.com",
              "logo": "https://ahycc.com/logo.png",
              "description": "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "10751 S. Saginaw Street, Suite L",
                "addressLocality": "Grand Blanc",
                "addressRegion": "MI",
                "postalCode": "48439",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "42.927563",
                "longitude": "-83.628977"
              },
              "telephone": "+18662272708",
              "email": "kevin@ahycc.com",
              "founder": {
                "@type": "Person",
                "name": "Kevin B. Stachowiak",
                "jobTitle": "Licensed Masters Social Worker (LMSW)",
                "hasCredential": [
                  "MSW - Master of Social Work",
                  "LMSW - Licensed Masters Social Worker"
                ]
              },
              "sameAs": [
                "https://www.psychologytoday.com/us/therapists/kevin-stachowiak-grand-blanc-mi/1234567",
                "https://www.therapyden.com/therapist/kevin-stachowiak-grand-blanc-mi",
                "https://www.monarchdirectory.com/therapist/kevin-stachowiak"
              ]
            })
          }}
        />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "A Healthier You Counseling Center",
              "image": "https://ahycc.com/logo.png",
              "description": "Mental health therapy services in Grand Blanc, Michigan specializing in depression, anxiety, and LGBTQ+ affirming care.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "10751 S. Saginaw Street, Suite L",
                "addressLocality": "Grand Blanc",
                "addressRegion": "MI",
                "postalCode": "48439",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "42.927563",
                "longitude": "-83.628977"
              },
              "url": "https://ahycc.com",
              "telephone": "+18662272708",
              "email": "kevin@ahycc.com",
              "priceRange": "$$",
              "openingHours": [
                "Mo 09:00-17:00",
                "Tu 09:00-17:00", 
                "We 09:00-17:00",
                "Th 09:00-17:00",
                "Fr 09:00-17:00"
              ],
              "paymentAccepted": "Cash, Check, Credit Card, Insurance",
              "currenciesAccepted": "USD"
            })
          }}
        />
        
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Kevin B. Stachowiak",
              "jobTitle": "Licensed Masters Social Worker (LMSW)",
              "description": "Licensed therapist specializing in depression, anxiety, and LGBTQ+ affirming care in Grand Blanc, Michigan.",
              "image": "https://ahycc.com/portrait-bottom-right-maspdqw7.png",
              "url": "https://ahycc.com/about",
              "telephone": "+18662272708",
              "email": "kevin@ahycc.com",
              "worksFor": {
                "@type": "Organization",
                "name": "A Healthier You Counseling Center",
                "url": "https://ahycc.com"
              },
              "hasCredential": [
                "MSW - Master of Social Work",
                "LMSW - Licensed Masters Social Worker"
              ],
              "knowsAbout": [
                "Depression Therapy",
                "Anxiety Treatment", 
                "LGBTQ+ Affirming Care",
                "Mental Health Counseling",
                "Transgender Care",
                "Individual Therapy"
              ],
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "10751 S. Saginaw Street, Suite L",
                "addressLocality": "Grand Blanc",
                "addressRegion": "MI",
                "postalCode": "48439",
                "addressCountry": "US"
              }
            })
          }}
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
