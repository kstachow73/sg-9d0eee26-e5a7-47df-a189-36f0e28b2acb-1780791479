
import { trackEvent as analyticsTrackEvent } from '@/components/analytics/Analytics';

// Re-export the track event function for backward compatibility
export const trackEvent = analyticsTrackEvent;

// Analytics utility functions
export const initializeAnalytics = () => {
  if (typeof window !== 'undefined') {
    const hasConsent = localStorage.getItem('analytics-consent') === 'true';
    return hasConsent;
  }
  return false;
};

export const setAnalyticsConsent = (consent: boolean) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('analytics-consent', consent.toString());
  }
};

export const getAnalyticsConsent = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('analytics-consent') === 'true';
  }
  return false;
};

// Page view tracking
export const trackPageView = (url: string, title?: string) => {
  if (!getAnalyticsConsent()) return;
  
  trackEvent('page_view', {
    page_location: url,
    page_title: title || document.title,
    anonymize_ip: true
  });
};

// Conversion tracking
export const trackConversion = (eventName: string, value?: number, currency?: string) => {
  if (!getAnalyticsConsent()) return;
  
  trackEvent(eventName, {
    value,
    currency: currency || 'USD',
    anonymize_ip: true
  });
};

// User engagement tracking
export const trackEngagement = (action: string, category?: string, label?: string) => {
  if (!getAnalyticsConsent()) return;
  
  trackEvent('engagement', {
    event_category: category || 'user_interaction',
    event_label: label,
    custom_parameter: action,
    anonymize_ip: true
  });
};

// Error tracking (anonymized)
export const trackError = (error: string, category?: string) => {
  if (!getAnalyticsConsent()) return;
  
  trackEvent('exception', {
    description: error,
    fatal: false,
    event_category: category || 'javascript_error',
    anonymize_ip: true
  });
};

// Therapy-specific event tracking
export const trackTherapyEvent = (eventType: 'appointment_request' | 'contact_form' | 'resource_download' | 'assessment_start', metadata?: Record<string, any>) => {
  if (!getAnalyticsConsent()) return;
  
  trackEvent(`therapy_${eventType}`, {
    ...metadata,
    anonymize_ip: true,
    // Ensure no PII is tracked
    user_id: undefined,
    email: undefined,
    phone: undefined
  });
};
