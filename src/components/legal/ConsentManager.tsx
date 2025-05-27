
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, Cookie, Eye, Lock } from 'lucide-react';

interface ConsentManagerProps {
  onConsentChange?: (consents: ConsentSettings) => void;
}

interface ConsentSettings {
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
  necessary: boolean;
}

export default function ConsentManager({ onConsentChange }: ConsentManagerProps) {
  const [showBanner, setShowBanner] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [consents, setConsents] = useState<ConsentSettings>({
    analytics: false,
    marketing: false,
    functional: true,
    necessary: true
  });

  useEffect(() => {
    const savedConsents = localStorage.getItem('cookie-consents');
    const consentTimestamp = localStorage.getItem('consent-timestamp');
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);

    if (!savedConsents || !consentTimestamp || parseInt(consentTimestamp) < thirtyDaysAgo) {
      setShowBanner(true);
    } else {
      const parsed = JSON.parse(savedConsents);
      setConsents(parsed);
      onConsentChange?.(parsed);
    }
  }, [onConsentChange]);

  const saveConsents = (newConsents: ConsentSettings) => {
    setConsents(newConsents);
    localStorage.setItem('cookie-consents', JSON.stringify(newConsents));
    localStorage.setItem('consent-timestamp', Date.now().toString());
    localStorage.setItem('analytics-consent', newConsents.analytics.toString());
    setShowBanner(false);
    setShowDetails(false);
    onConsentChange?.(newConsents);
  };

  const acceptAll = () => {
    saveConsents({
      analytics: true,
      marketing: true,
      functional: true,
      necessary: true
    });
  };

  const acceptNecessary = () => {
    saveConsents({
      analytics: false,
      marketing: false,
      functional: true,
      necessary: true
    });
  };

  const updateConsent = (type: keyof ConsentSettings, value: boolean) => {
    const newConsents = { ...consents, [type]: value };
    setConsents(newConsents);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t shadow-lg">
      {!showDetails ? (
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Cookie className="h-5 w-5 text-sage-600" />
                <h3 className="font-semibold">Privacy & Cookies</h3>
              </div>
              <p className="text-sm text-gray-600">
                We use cookies to enhance your experience and analyze site usage. 
                Your privacy is important to us, and we comply with HIPAA regulations.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowDetails(true)}
              >
                Customize
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={acceptNecessary}
              >
                Necessary Only
              </Button>
              <Button
                size="sm"
                onClick={acceptAll}
                className="bg-sage-600 hover:bg-sage-700"
              >
                Accept All
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-sage-600" />
              Privacy Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Lock className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Necessary</span>
                      <Badge variant="secondary" className="text-xs">Required</Badge>
                    </div>
                    <p className="text-xs text-gray-600">
                      Essential for website functionality and security
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={true}
                    disabled
                    className="ml-3"
                  />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Eye className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">Analytics</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Help us understand how you use our site
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={consents.analytics}
                    onChange={(e) => updateConsent('analytics', e.target.checked)}
                    className="ml-3"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Cookie className="h-4 w-4 text-purple-600" />
                      <span className="font-medium">Functional</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Remember your preferences and settings
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={consents.functional}
                    onChange={(e) => updateConsent('functional', e.target.checked)}
                    className="ml-3"
                  />
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">Marketing</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Personalized content and advertisements
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={consents.marketing}
                    onChange={(e) => updateConsent('marketing', e.target.checked)}
                    className="ml-3"
                  />
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">HIPAA Compliance Notice</h4>
              <p className="text-sm text-blue-800">
                This website is designed to comply with HIPAA privacy regulations. 
                No personal health information is collected through cookies or analytics. 
                All therapy communications occur through secure, HIPAA-compliant platforms.
              </p>
            </div>

            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => saveConsents(consents)}
              >
                Save Preferences
              </Button>
              <Button
                onClick={acceptAll}
                className="bg-sage-600 hover:bg-sage-700"
              >
                Accept All
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
