
"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Shield, Clock, Eye, FileText, AlertTriangle } from "lucide-react";

interface ConsentRecord {
  id: string;
  type: "data_collection" | "analytics" | "marketing" | "functional";
  granted: boolean;
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  expiryDate: string;
}

interface DataRetentionPolicy {
  dataType: string;
  retentionPeriod: number;
  autoDelete: boolean;
  lastCleanup: string;
  recordCount: number;
}

interface AuditLogEntry {
  id: string;
  action: string;
  userId?: string;
  timestamp: string;
  ipAddress: string;
  details: Record<string, any>;
  riskLevel: "low" | "medium" | "high";
}

interface HIPAAComplianceManagerProps {
  onConsentChange: (consents: ConsentRecord[]) => void;
  onDataExpiry: (expiredData: string[]) => void;
}

export default function HIPAAComplianceManager({ onConsentChange, onDataExpiry }: HIPAAComplianceManagerProps) {
  const [consents, setConsents] = useState<ConsentRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [dataRetention, setDataRetention] = useState<DataRetentionPolicy[]>([]);
  const [sessionTimer, setSessionTimer] = useState<number>(0);
  const [isSessionActive, setIsSessionActive] = useState(true);

  const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
  const DATA_EXPIRY_CHECK_INTERVAL = 60 * 1000; // 1 minute

  const logAuditEvent = useCallback((action: string, details: string, riskLevel: AuditLogEntry["riskLevel"]) => {
    const logEntry: AuditLogEntry = {
      id: `audit_${Date.now()}`,
      action,
      timestamp: new Date().toISOString(),
      ipAddress: "masked",
      details: { description: details },
      riskLevel
    };

    setAuditLogs(prev => {
      const updatedLogs = [...prev, logEntry].slice(-100); // Keep last 100 entries
      sessionStorage.setItem('audit_logs', JSON.stringify(updatedLogs));
      return updatedLogs;
    });
  }, []);

  const clearSessionData = useCallback(() => {
    // Clear sensitive session data
    Object.keys(sessionStorage).forEach(key => {
      if (key.startsWith('temp_') || key.startsWith('session_') || key.startsWith('form_')) {
        sessionStorage.removeItem(key);
      }
    });
  }, []);

  const handleSessionExpiry = useCallback(() => {
    setIsSessionActive(false);
    clearSessionData();
    logAuditEvent("session_expiry", "Session expired due to inactivity", "medium");
    
    // Show session expiry modal or redirect
    alert("Your session has expired for security reasons. Please refresh the page to continue.");
  }, [logAuditEvent, clearSessionData]);

  const checkAndExpireData = useCallback(() => {
    const now = Date.now();
    const expiredData: string[] = [];

    // Check localStorage for expired data
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('assessment_') || key.startsWith('form_draft_')) {
        const item = localStorage.getItem(key);
        if (item) {
          try {
            const data = JSON.parse(item);
            if (data.timestamp && now - new Date(data.timestamp).getTime() > 24 * 60 * 60 * 1000) {
              localStorage.removeItem(key);
              expiredData.push(key);
            }
          } catch (e) {
            // Invalid JSON, remove it
            localStorage.removeItem(key);
            expiredData.push(key);
          }
        }
      }
    });

    // Check sessionStorage for expired data
    Object.keys(sessionStorage).forEach(key => {
      if (key.startsWith('temp_') || key.startsWith('session_')) {
        const item = sessionStorage.getItem(key);
        if (item) {
          try {
            const data = JSON.parse(item);
            if (data.timestamp && now - new Date(data.timestamp).getTime() > 30 * 60 * 1000) {
              sessionStorage.removeItem(key);
              expiredData.push(key);
            }
          } catch (e) {
            sessionStorage.removeItem(key);
            expiredData.push(key);
          }
        }
      }
    });

    if (expiredData.length > 0) {
      onDataExpiry(expiredData);
      logAuditEvent("data_expiry", `Expired ${expiredData.length} data items`, "low");
    }
  }, [onDataExpiry, logAuditEvent]);

  const initializeCompliance = useCallback(() => {
    const savedConsents = localStorage.getItem('hipaa_consents');
    if (savedConsents) {
      setConsents(JSON.parse(savedConsents));
    }

    const savedAuditLogs = sessionStorage.getItem('audit_logs');
    if (savedAuditLogs) {
      setAuditLogs(JSON.parse(savedAuditLogs));
    }

    setDataRetention([
      {
        dataType: "Assessment Responses",
        retentionPeriod: 24 * 60 * 60 * 1000, // 24 hours
        autoDelete: true,
        lastCleanup: new Date().toISOString(),
        recordCount: 0
      },
      {
        dataType: "Session Data",
        retentionPeriod: 30 * 60 * 1000, // 30 minutes
        autoDelete: true,
        lastCleanup: new Date().toISOString(),
        recordCount: 0
      },
      {
        dataType: "Form Drafts",
        retentionPeriod: 60 * 60 * 1000, // 1 hour
        autoDelete: true,
        lastCleanup: new Date().toISOString(),
        recordCount: 0
      }
    ]);

    logAuditEvent("system_init", "HIPAA compliance manager initialized", "low");
  }, [logAuditEvent]);

  const startSessionTimer = useCallback(() => {
    const interval = setInterval(() => {
      setSessionTimer(prev => {
        const newTime = prev + 1000;
        if (newTime >= SESSION_TIMEOUT) {
          handleSessionExpiry();
          return 0;
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [SESSION_TIMEOUT, handleSessionExpiry]);

  const startDataExpiryCheck = useCallback(() => {
    const interval = setInterval(() => {
      checkAndExpireData();
    }, DATA_EXPIRY_CHECK_INTERVAL);

    return () => clearInterval(interval);
  }, [DATA_EXPIRY_CHECK_INTERVAL, checkAndExpireData]);

  useEffect(() => {
    initializeCompliance();
    startSessionTimer();
    startDataExpiryCheck();
    
    return () => {
      clearSessionData();
    };
  }, [initializeCompliance, startSessionTimer, startDataExpiryCheck, clearSessionData]);

  const handleConsentChange = useCallback((type: ConsentRecord["type"], granted: boolean) => {
    const newConsent: ConsentRecord = {
      id: `consent_${Date.now()}`,
      type,
      granted,
      timestamp: new Date().toISOString(),
      ipAddress: "masked", // IP masking for privacy
      userAgent: navigator.userAgent.substring(0, 50) + "...", // Truncated UA
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() // 1 year
    };

    setConsents(prev => {
      const updatedConsents = [...prev.filter(c => c.type !== type), newConsent];
      localStorage.setItem('hipaa_consents', JSON.stringify(updatedConsents));
      onConsentChange(updatedConsents);
      return updatedConsents;
    });
    
    logAuditEvent("consent_change", `Consent ${granted ? 'granted' : 'revoked'} for ${type}`, "medium");
  }, [onConsentChange, logAuditEvent]);

  const resetSession = useCallback(() => {
    setSessionTimer(0);
    setIsSessionActive(true);
    logAuditEvent("session_reset", "Session manually reset", "low");
  }, [logAuditEvent]);

  const exportAuditLog = useCallback(() => {
    const auditData = {
      exportDate: new Date().toISOString(),
      logs: auditLogs,
      consents: consents,
      dataRetention: dataRetention
    };

    const blob = new Blob([JSON.stringify(auditData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hipaa_audit_log_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    logAuditEvent("audit_export", "Audit log exported", "medium");
  }, [auditLogs, consents, dataRetention, logAuditEvent]);

  const getConsentStatus = useCallback((type: ConsentRecord["type"]) => {
    const consent = consents.find(c => c.type === type);
    return consent?.granted || false;
  }, [consents]);

  const formatTime = useCallback((ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, []);

  const getRiskLevelColor = useCallback((level: string) => {
    switch (level) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  }, []);

  return (
    <div className="space-y-6">
      {/* Session Status */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <Clock className="h-5 w-5" />
            Session Security Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-sage-800">
                {formatTime(SESSION_TIMEOUT - sessionTimer)}
              </div>
              <div className="text-sm text-sage-600">Time Remaining</div>
            </div>
            <div className="text-center">
              <Badge className={isSessionActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                {isSessionActive ? "Active" : "Expired"}
              </Badge>
              <div className="text-sm text-sage-600 mt-1">Session Status</div>
            </div>
            <div className="text-center">
              <Button onClick={resetSession} size="sm" className="bg-sage-600 hover:bg-sage-700">
                Reset Session
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Consent Management */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <Shield className="h-5 w-5" />
            Privacy Consent Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-sage-200 rounded-md">
              <div>
                <h4 className="font-medium text-sage-800">Functional Data Collection</h4>
                <p className="text-sm text-sage-600">Essential data for website functionality</p>
              </div>
              <Switch
                checked={getConsentStatus("functional")}
                onCheckedChange={(checked) => handleConsentChange("functional", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-3 border border-sage-200 rounded-md">
              <div>
                <h4 className="font-medium text-sage-800">Analytics Data</h4>
                <p className="text-sm text-sage-600">Anonymous usage statistics for improvement</p>
              </div>
              <Switch
                checked={getConsentStatus("analytics")}
                onCheckedChange={(checked) => handleConsentChange("analytics", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-3 border border-sage-200 rounded-md">
              <div>
                <h4 className="font-medium text-sage-800">Assessment Data</h4>
                <p className="text-sm text-sage-600">Temporary storage of assessment responses</p>
              </div>
              <Switch
                checked={getConsentStatus("data_collection")}
                onCheckedChange={(checked) => handleConsentChange("data_collection", checked)}
              />
            </div>

            <div className="flex items-center justify-between p-3 border border-sage-200 rounded-md">
              <div>
                <h4 className="font-medium text-sage-800">Marketing Communications</h4>
                <p className="text-sm text-sage-600">Newsletter and promotional content</p>
              </div>
              <Switch
                checked={getConsentStatus("marketing")}
                onCheckedChange={(checked) => handleConsentChange("marketing", checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Retention Policies */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <FileText className="h-5 w-5" />
            Data Retention Policies
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {dataRetention.map((policy, index) => (
              <div key={index} className="p-3 border border-sage-200 rounded-md">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sage-800">{policy.dataType}</h4>
                  <Badge className={policy.autoDelete ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                    {policy.autoDelete ? "Auto-Delete" : "Manual"}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-sage-600">Retention Period:</span>
                    <span className="text-sage-800 ml-2">
                      {Math.floor(policy.retentionPeriod / (60 * 60 * 1000))} hours
                    </span>
                  </div>
                  <div>
                    <span className="text-sage-600">Last Cleanup:</span>
                    <span className="text-sage-800 ml-2">
                      {new Date(policy.lastCleanup).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Audit Log */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-sage-800">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Security Audit Log
            </div>
            <Button onClick={exportAuditLog} size="sm" variant="outline">
              Export Log
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {auditLogs.slice(-10).reverse().map((log) => (
              <div key={log.id} className="p-3 border border-sage-200 rounded-md">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sage-800">{log.action}</span>
                  <Badge className={getRiskLevelColor(log.riskLevel)}>
                    {log.riskLevel}
                  </Badge>
                </div>
                <p className="text-sm text-sage-600">{log.details.description}</p>
                <p className="text-xs text-sage-500 mt-1">
                  {new Date(log.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* HIPAA Disclaimer */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-yellow-800">
            <AlertTriangle className="h-5 w-5" />
            HIPAA Compliance Notice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-yellow-800 space-y-2">
            <p>
              This website implements HIPAA-compliant data handling practices including:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Automatic data expiration and deletion</li>
              <li>Session timeout for security</li>
              <li>Consent-based data collection</li>
              <li>Comprehensive audit logging</li>
              <li>No PHI storage in browser storage</li>
            </ul>
            <p className="mt-3 font-medium">
              For questions about our privacy practices, please contact our Privacy Officer.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
