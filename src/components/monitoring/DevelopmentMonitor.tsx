
import React, { useEffect, useState } from 'react';
import { SSRSafetyGuard } from '@/utils/ssrSafetyGuard';

interface MonitoringReport {
  ssrViolations: number;
  jsErrors: number;
  resourceErrors: number;
  lastCheck: string;
}

export default function DevelopmentMonitor() {
  const [report, setReport] = useState<MonitoringReport>({
    ssrViolations: 0,
    jsErrors: 0,
    resourceErrors: 0,
    lastCheck: new Date().toISOString()
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [errors, setErrors] = useState<any[]>([]);

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      setIsVisible(true);
      
      // Monitor for errors
      const handleError = (event: ErrorEvent) => {
        setErrors(prev => [...prev, {
          id: Date.now(),
          message: event.message,
          timestamp: new Date().toISOString()
        }]);
      };

      window.addEventListener('error', handleError);
      return () => window.removeEventListener('error', handleError);
    }
  }, []);

  useEffect(() => {
    const updateReport = () => {
      const ssrViolations = SSRSafetyGuard.getViolations();
      
      setReport({
        ssrViolations: ssrViolations.length,
        jsErrors: errors.length,
        resourceErrors: 0,
        lastCheck: new Date().toISOString()
      });
    };

    const interval = setInterval(updateReport, 5000);
    return () => clearInterval(interval);
  }, [errors]);

  if (!isVisible || process.env.NODE_ENV !== 'development') {
    return null;
  }

  const hasIssues = report.ssrViolations > 0 || report.jsErrors > 0;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className={`bg-white border-2 rounded-lg shadow-lg p-4 min-w-64 ${
        hasIssues ? 'border-red-500' : 'border-green-500'
      }`}>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-sm">🛡️ Softgen Monitor</h3>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs text-gray-500 hover:text-gray-700"
          >
            {isExpanded ? '−' : '+'}
          </button>
        </div>
        
        <div className="space-y-1 text-xs">
          <div className={`flex justify-between ${report.ssrViolations > 0 ? 'text-red-600' : 'text-green-600'}`}>
            <span>SSR Safety:</span>
            <span>{report.ssrViolations === 0 ? '✓' : `${report.ssrViolations} issues`}</span>
          </div>
          
          <div className={`flex justify-between ${report.jsErrors > 0 ? 'text-red-600' : 'text-green-600'}`}>
            <span>JS Errors:</span>
            <span>{report.jsErrors === 0 ? '✓' : report.jsErrors}</span>
          </div>
          
          <div className="flex justify-between text-green-600">
            <span>Preview:</span>
            <span>✓ Running</span>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="text-xs text-gray-500 mb-2">
              Last check: {new Date(report.lastCheck).toLocaleTimeString()}
            </div>
            
            {errors.length > 0 && (
              <div className="max-h-32 overflow-y-auto">
                <div className="text-xs font-medium mb-1">Recent Errors:</div>
                {errors.slice(-3).map(error => (
                  <div key={error.id} className="text-xs text-red-600 mb-1">
                    {error.message.substring(0, 50)}...
                  </div>
                ))}
              </div>
            )}
            
            <button
              onClick={() => {
                SSRSafetyGuard.clearViolations();
                setErrors([]);
                console.log('🛡️ Monitoring data cleared');
              }}
              className="w-full mt-2 bg-blue-500 text-white text-xs py-1 px-2 rounded hover:bg-blue-600"
            >
              Clear & Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
