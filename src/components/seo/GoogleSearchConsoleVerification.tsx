
import Head from "next/head";

interface GoogleSearchConsoleVerificationProps {
  verificationCode?: string;
}

export default function GoogleSearchConsoleVerification({ 
  verificationCode 
}: GoogleSearchConsoleVerificationProps) {
  // Default verification code placeholder - user will need to replace with actual code
  const defaultCode = "YOUR_VERIFICATION_CODE_HERE";
  const code = verificationCode || defaultCode;

  return (
    <Head>
      <meta name="google-site-verification" content={code} />
      
      {/* Additional SEO and indexing optimization */}
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      
      {/* Voice search optimization */}
      <meta name="voice-search-keywords" content="therapist near me, mental health help, anxiety treatment, depression therapy, LGBTQ affirming care, Grand Blanc Michigan" />
      
      {/* Mobile-first indexing signals */}
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="format-detection" content="telephone=yes" />
    </Head>
  );
}
