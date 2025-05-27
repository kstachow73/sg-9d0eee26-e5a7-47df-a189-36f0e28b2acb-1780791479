
"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Database, Clock, AlertCircle } from "lucide-react";

interface SecureDataItem {
  id: string;
  type: "pii" | "symptoms" | "assessment" | "session";
  data: any;
  timestamp: string;
  expiryTime: string;
  encrypted: boolean;
}

interface DataSeparationConfig {
  piiStorage: "none" | "session" | "local";
  symptomsStorage: "session" | "local" | "memory";
  assessmentStorage: "session" | "memory";
  sessionStorage: "session" | "memory";
}

interface SecureDataHandlerProps {
  onDataExpiry: (expiredItems: string[]) => void;
  onSecurityAlert: (alert: string) => void;
}

export default function SecureDataHandler({ onDataExpiry, onSecurityAlert }: SecureDataHandlerProps) {
  const [secureData, setSecureData] = useState<SecureDataItem[]>([]);
  const [dataConfig, setDataConfig] = useState<DataSeparationConfig>({
    piiStorage: "none",
    symptomsStorage: "memory",
    assessmentStorage: "memory",
    sessionStorage: "session"
  });
  const [memoryStore, setMemoryStore] = useState<Map<string, any>>(new Map());

  const EXPIRY_TIMES = {
    pii: 0, // Never store PII
    symptoms: 30 * 60 * 1000, // 30 minutes
    assessment: 60 * 60 * 1000, // 1 hour
    session: 30 * 60 * 1000 // 30 minutes
  };

  const updateSecureDataList = useCallback(() => {
    const allData: SecureDataItem[] = [];

    // From memory
    memoryStore.forEach(item => allData.push(item));

    // From session storage
    Object.keys(sessionStorage).forEach(key => {
      if (key.startsWith('secure_')) {
        try {
          const item = JSON.parse(sessionStorage.getItem(key) || '{}');
          allData.push(item);
        } catch (e) {
          sessionStorage.removeItem(key);
        }
      }
    });

    // From local storage
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('secure_')) {
        try {
          const item = JSON.parse(localStorage.getItem(key) || '{}');
          allData.push(item);
        } catch (e) {
          localStorage.removeItem(key);
        }
      }
    });

    setSecureData(allData);
  }, [memoryStore]);

  const checkDataExpiry = useCallback(() => {
    const now = Date.now();
    const expiredItems: string[] = [];

    // Check memory store
    memoryStore.forEach((item, key) => {
      if (item.expiryTime && now > new Date(item.expiryTime).getTime()) {
        memoryStore.delete(key);
        expiredItems.push(key);
      }
    });

    // Check session storage
    Object.keys(sessionStorage).forEach(key => {
      if (key.startsWith('secure_')) {
        try {
          const item = JSON.parse(sessionStorage.getItem(key) || '{}');
          if (item.expiryTime && now > new Date(item.expiryTime).getTime()) {
            sessionStorage.removeItem(key);
            expiredItems.push(key);
          }
        } catch (e) {
          sessionStorage.removeItem(key);
          expiredItems.push(key);
        }
      }
    });

    // Check local storage (should be minimal)
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('secure_')) {
        try {
          const item = JSON.parse(localStorage.getItem(key) || '{}');
          if (item.expiryTime && now > new Date(item.expiryTime).getTime()) {
            localStorage.removeItem(key);
            expiredItems.push(key);
          }
        } catch (e) {
          localStorage.removeItem(key);
          expiredItems.push(key);
        }
      }
    });

    if (expiredItems.length > 0) {
      onDataExpiry(expiredItems);
      updateSecureDataList();
    }
  }, [memoryStore, onDataExpiry, updateSecureDataList]);

  useEffect(() => {
    const interval = setInterval(checkDataExpiry, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [checkDataExpiry]);

  const storeSecureData = (type: SecureDataItem["type"], data: any, id?: string) => {
    const itemId = id || `${type}_${Date.now()}`;
    const timestamp = new Date().toISOString();
    const expiryTime = new Date(Date.now() + EXPIRY_TIMES[type]).toISOString();

    // PII should never be stored
    if (type === "pii") {
      onSecurityAlert("Attempted to store PII data - blocked for HIPAA compliance");
      return null;
    }

    const secureItem: SecureDataItem = {
      id: itemId,
      type,
      data: sanitizeData(data, type),
      timestamp,
      expiryTime,
      encrypted: false // In production, implement encryption
    };

    const storageLocation = getStorageLocation(type);
    
    switch (storageLocation) {
      case "memory":
        memoryStore.set(itemId, secureItem);
        setMemoryStore(new Map(memoryStore));
        break;
      case "session":
        sessionStorage.setItem(`secure_${itemId}`, JSON.stringify(secureItem));
        break;
      case "local":
        localStorage.setItem(`secure_${itemId}`, JSON.stringify(secureItem));
        break;
      case "none":
        onSecurityAlert(`Data type ${type} is configured not to be stored`);
        return null;
    }

    updateSecureDataList();
    return itemId;
  };

  const retrieveSecureData = (id: string): SecureDataItem | null => {
    // Check memory first
    if (memoryStore.has(id)) {
      return memoryStore.get(id) || null;
    }

    // Check session storage
    const sessionItem = sessionStorage.getItem(`secure_${id}`);
    if (sessionItem) {
      try {
        return JSON.parse(sessionItem);
      } catch (e) {
        sessionStorage.removeItem(`secure_${id}`);
      }
    }

    // Check local storage
    const localItem = localStorage.getItem(`secure_${id}`);
    if (localItem) {
      try {
        return JSON.parse(localItem);
      } catch (e) {
        localStorage.removeItem(`secure_${id}`);
      }
    }

    return null;
  };

  const deleteSecureData = (id: string) => {
    memoryStore.delete(id);
    sessionStorage.removeItem(`secure_${id}`);
    localStorage.removeItem(`secure_${id}`);
    setMemoryStore(new Map(memoryStore));
    updateSecureDataList();
  };

  const sanitizeData = (data: any, type: SecureDataItem["type"]) => {
    switch (type) {
      case "pii":
        // Should never reach here, but if it does, strip all PII
        return {};
      case "symptoms":
        // Remove any potential identifying information
        if (typeof data === "object") {
          const sanitized = { ...data };
          delete sanitized.name;
          delete sanitized.email;
          delete sanitized.phone;
          delete sanitized.address;
          return sanitized;
        }
        return data;
      case "assessment":
        // Keep only assessment responses, remove metadata
        if (typeof data === "object") {
          return {
            responses: data.responses || data,
            score: data.score,
            category: data.category
          };
        }
        return data;
      case "session":
        // Keep only essential session data
        if (typeof data === "object") {
          return {
            sessionId: data.sessionId,
            startTime: data.startTime,
            lastActivity: data.lastActivity
          };
        }
        return data;
      default:
        return data;
    }
  };

  const getStorageLocation = (type: SecureDataItem["type"]): string => {
    switch (type) {
      case "pii": return dataConfig.piiStorage;
      case "symptoms": return dataConfig.symptomsStorage;
      case "assessment": return dataConfig.assessmentStorage;
      case "session": return dataConfig.sessionStorage;
      default: return "memory";
    }
  };

  const clearAllData = () => {
    memoryStore.clear();
    setMemoryStore(new Map());

    Object.keys(sessionStorage).forEach(key => {
      if (key.startsWith('secure_')) {
        sessionStorage.removeItem(key);
      }
    });

    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('secure_')) {
        localStorage.removeItem(key);
      }
    });

    updateSecureDataList();
    onSecurityAlert("All secure data cleared");
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "pii": return "bg-red-100 text-red-800";
      case "symptoms": return "bg-blue-100 text-blue-800";
      case "assessment": return "bg-green-100 text-green-800";
      case "session": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStorageIcon = (type: string) => {
    const location = getStorageLocation(type as SecureDataItem["type"]);
    switch (location) {
      case "memory": return "🧠";
      case "session": return "⏱️";
      case "local": return "💾";
      case "none": return "🚫";
      default: return "❓";
    }
  };

  const formatTimeRemaining = (expiryTime: string) => {
    const now = Date.now();
    const expiry = new Date(expiryTime).getTime();
    const remaining = expiry - now;
    
    if (remaining <= 0) return "Expired";
    
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Data Separation Configuration */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sage-800">
            <Shield className="h-5 w-5" />
            Data Separation Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-sage-200 rounded-md">
                <div>
                  <h4 className="font-medium text-sage-800">PII Data</h4>
                  <p className="text-sm text-sage-600">Personal Identifying Information</p>
                </div>
                <Badge className="bg-red-100 text-red-800">
                  🚫 Never Stored
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 border border-sage-200 rounded-md">
                <div>
                  <h4 className="font-medium text-sage-800">Symptoms Data</h4>
                  <p className="text-sm text-sage-600">Symptom descriptions and severity</p>
                </div>
                <Badge className="bg-blue-100 text-blue-800">
                  🧠 Memory Only
                </Badge>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-sage-200 rounded-md">
                <div>
                  <h4 className="font-medium text-sage-800">Assessment Data</h4>
                  <p className="text-sm text-sage-600">Assessment responses and scores</p>
                </div>
                <Badge className="bg-green-100 text-green-800">
                  🧠 Memory Only
                </Badge>
              </div>

              <div className="flex items-center justify-between p-3 border border-sage-200 rounded-md">
                <div>
                  <h4 className="font-medium text-sage-800">Session Data</h4>
                  <p className="text-sm text-sage-600">Session timing and activity</p>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">
                  ⏱️ Session Storage
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Secure Data */}
      <Card className="border-sage-200">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-sage-800">
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Secure Data Inventory
            </div>
            <Button onClick={clearAllData} variant="outline" size="sm">
              Clear All Data
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {secureData.length === 0 ? (
            <div className="text-center py-8 text-sage-600">
              No secure data currently stored
            </div>
          ) : (
            <div className="space-y-3">
              {secureData.map((item) => (
                <div key={item.id} className="p-3 border border-sage-200 rounded-md">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getStorageIcon(item.type)}</span>
                      <h4 className="font-medium text-sage-800">{item.id}</h4>
                      <Badge className={getTypeColor(item.type)}>
                        {item.type}
                      </Badge>
                    </div>
                    <Button
                      onClick={() => deleteSecureData(item.id)}
                      size="sm"
                      variant="outline"
                    >
                      Delete
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-sage-600">Created:</span>
                      <span className="text-sage-800 ml-2">
                        {new Date(item.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-sage-600">Expires in:</span>
                      <span className="text-sage-800 ml-2">
                        {formatTimeRemaining(item.expiryTime)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Security Guidelines */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <AlertCircle className="h-5 w-5" />
            HIPAA Data Handling Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-blue-800 space-y-2">
            <h4 className="font-medium">Data Separation Principles:</h4>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>PII (names, addresses, phone numbers) is never stored</li>
              <li>Symptoms and assessment data stored in memory only</li>
              <li>All data has automatic expiration times</li>
              <li>Session data is cleared on browser close</li>
              <li>No cross-contamination between data types</li>
            </ul>
            
            <h4 className="font-medium mt-4">Security Features:</h4>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Automatic data sanitization</li>
              <li>Timed data expiry</li>
              <li>Memory-only storage for sensitive data</li>
              <li>No persistent storage of health information</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
