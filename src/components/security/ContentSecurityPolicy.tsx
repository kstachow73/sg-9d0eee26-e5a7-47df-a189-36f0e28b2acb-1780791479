
import { memo } from 'react';
import Head from 'next/head';

interface ContentSecurityPolicyProps {
  nonce?: string;
}

const ContentSecurityPolicy = memo(function ContentSecurityPolicy({ nonce }: ContentSecurityPolicyProps) {
  const cspPolicy = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com https://www.googletagmanager.com https://www.google-analytics.com https://ahealthieryoucounselingcenter.clientsecure.me",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://maps.googleapis.com https://www.google-analytics.com https://ahealthieryoucounselingcenter.clientsecure.me",
    "frame-src 'self' https://maps.google.com https://ahealthieryoucounselingcenter.clientsecure.me",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' https://ahealthieryoucounselingcenter.clientsecure.me",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests"
  ].join('; ');

  return (
    <Head>
      <meta httpEquiv="Content-Security-Policy" content={cspPolicy} />
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="DENY" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
      <meta httpEquiv="Permissions-Policy" content="geolocation=(), microphone=(), camera=()" />
      <meta httpEquiv="Strict-Transport-Security" content="max-age=31536000; includeSubDomains; preload" />
    </Head>
  );
});

export default ContentSecurityPolicy;
