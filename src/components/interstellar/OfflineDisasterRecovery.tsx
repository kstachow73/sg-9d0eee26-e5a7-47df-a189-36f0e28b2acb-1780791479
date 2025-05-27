
// START: Offline/Disaster Recovery Fallback UI
import { useState, useEffect, useCallback, useMemo } from "react";

interface ConnectionState {
  isOnline: boolean;
  connectionType: string;
  effectiveType: string;
  downlink: number;
  rtt: number;
}

interface OfflineContent {
  essentialPages: Record<string, string>;
  emergencyContacts: Array<{
    name: string;
    phone: string;
    type: "crisis" | "emergency" | "support";
  }>;
  offlineResources: Array<{
    title: string;
    content: string;
    type: "coping" | "breathing" | "grounding";
  }>;
}

export default function OfflineDisasterRecovery({ children }: { children: React.ReactNode }) {
  const [connectionState, setConnectionState] = useState<ConnectionState>({
    isOnline: true,
    connectionType: "unknown",
    effectiveType: "4g",
    downlink: 10,
    rtt: 100
  });

  const [offlineMode, setOfflineMode] = useState(false);
  const [showOfflineUI, setShowOfflineUI] = useState(false);

  const offlineContent: OfflineContent = useMemo(() => ({
    essentialPages: {
      "/": "A Healthier You Counseling Center - Mental Health Support",
      "/contact": "Contact: (866) 227-2708 | help@ahycc.com | 10751 S. Saginaw Street, Suite L, Grand Blanc, MI 48439",
      "/crisis": "Crisis Resources: National Suicide Prevention Lifeline: 988 | Crisis Text Line: Text HOME to 741741",
      "/services": "Services: Depression & Anxiety Therapy, LGBTQ+ Affirming Care, Telehealth Sessions"
    },
    emergencyContacts: [
      {
        name: "National Suicide Prevention Lifeline",
        phone: "988",
        type: "crisis"
      },
      {
        name: "Crisis Text Line",
        phone: "741741",
        type: "crisis"
      },
      {
        name: "Emergency Services",
        phone: "911",
        type: "emergency"
      },
      {
        name: "A Healthier You Counseling",
        phone: "(866) 227-2708",
        type: "support"
      }
    ],
    offlineResources: [
      {
        title: "4-7-8 Breathing Exercise",
        content: "Inhale for 4 counts, hold for 7 counts, exhale for 8 counts. Repeat 4 times.",
        type: "breathing"
      },
      {
        title: "5-4-3-2-1 Grounding Technique",
        content: "Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste.",
        type: "grounding"
      },
      {
        title: "Progressive Muscle Relaxation",
        content: "Tense and release each muscle group for 5 seconds, starting from your toes and working up.",
        type: "coping"
      },
      {
        title: "STOP Technique",
        content: "Stop what you're doing, Take a breath, Observe your thoughts and feelings, Proceed mindfully.",
        type: "coping"
      }
    ]
  }), []);

  const updateConnectionState = useCallback(() => {
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    
    setConnectionState({
      isOnline: navigator.onLine,
      connectionType: connection?.type || "unknown",
      effectiveType: connection?.effectiveType || "4g",
      downlink: connection?.downlink || 10,
      rtt: connection?.rtt || 100
    });
  }, []);

  const showOfflineNotification = useCallback(() => {
    const notification = document.createElement("div");
    notification.className = "fixed top-4 right-4 bg-red-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm";
    notification.innerHTML = `
      <div class="flex items-start space-x-3">
        <svg class="w-5 h-5 text-red-200 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>
        <div class="flex-1">
          <h4 class="font-medium">Connection Lost</h4>
          <p class="text-sm mt-1">You're now in offline mode. Essential resources are still available.</p>
          <button onclick="document.getElementById('offline-resources').style.display='block'; this.closest('.bg-red-600').remove();" 
                  class="mt-2 text-xs bg-white text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors">
            View Offline Resources
          </button>
        </div>
        <button onclick="this.parentElement.parentElement.remove()" class="text-red-200 hover:text-white">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 10000);
  }, []);

  const showOnlineNotification = useCallback(() => {
    const notification = document.createElement("div");
    notification.className = "fixed top-4 right-4 bg-green-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm";
    notification.innerHTML = `
      <div class="flex items-center space-x-3">
        <svg class="w-5 h-5 text-green-200" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
        </svg>
        <div class="flex-1">
          <h4 class="font-medium">Connection Restored</h4>
          <p class="text-sm">You're back online. All features are now available.</p>
        </div>
        <button onclick="this.parentElement.parentElement.remove()" class="text-green-200 hover:text-white">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
          </svg>
        </button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 5000);
  }, []);

  const enableOfflineMode = useCallback(() => {
    setOfflineMode(true);
    setShowOfflineUI(true);
    
    // Cache essential content
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(registration => {
        registration.active?.postMessage({
          type: 'CACHE_ESSENTIAL_CONTENT',
          content: offlineContent
        });
      });
    }
    
    // Show offline notification
    showOfflineNotification();
  }, [offlineContent, showOfflineNotification]);

  const disableOfflineMode = useCallback(() => {
    setOfflineMode(false);
    setShowOfflineUI(false);
    
    // Show online notification
    showOnlineNotification();
  }, [showOnlineNotification]);

  const createOfflineResourcesPanel = useCallback(() => {
    const panel = document.createElement("div");
    panel.id = "offline-resources";
    panel.className = "fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4";
    panel.style.display = "none";
    
    panel.innerHTML = `
      <div class="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-2xl font-bold text-gray-900">Offline Resources</h2>
            <button onclick="this.closest('#offline-resources').style.display='none'" 
                    class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
              </svg>
            </button>
          </div>
          
          <div class="space-y-6">
            <div>
              <h3 class="text-lg font-semibold text-red-600 mb-3">Emergency Contacts</h3>
              <div class="grid gap-3">
                ${offlineContent.emergencyContacts.map(contact => `
                  <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <div class="font-medium">${contact.name}</div>
                      <div class="text-sm text-gray-600 capitalize">${contact.type}</div>
                    </div>
                    <a href="tel:${contact.phone}" 
                       class="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors">
                      ${contact.phone}
                    </a>
                  </div>
                `).join('')}
              </div>
            </div>
            
            <div>
              <h3 class="text-lg font-semibold text-sage-600 mb-3">Coping Techniques</h3>
              <div class="space-y-3">
                ${offlineContent.offlineResources.map(resource => `
                  <div class="p-4 border border-gray-200 rounded-lg">
                    <h4 class="font-medium text-gray-900 mb-2">${resource.title}</h4>
                    <p class="text-gray-700">${resource.content}</p>
                    <span class="inline-block mt-2 px-2 py-1 bg-sage-100 text-sage-700 text-xs rounded-full capitalize">
                      ${resource.type}
                    </span>
                  </div>
                `).join('')}
              </div>
            </div>
            
            <div>
              <h3 class="text-lg font-semibold text-blue-600 mb-3">Essential Information</h3>
              <div class="space-y-2">
                ${Object.entries(offlineContent.essentialPages).map(([path, content]) => `
                  <div class="p-3 bg-blue-50 rounded-lg">
                    <div class="font-medium text-blue-900">${path}</div>
                    <div class="text-sm text-blue-700">${content}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(panel);
  }, [offlineContent]);

  useEffect(() => {
    // Initial connection state
    updateConnectionState();
    
    // Create offline resources panel
    createOfflineResourcesPanel();
    
    // Listen for connection changes
    const handleOnline = () => {
      updateConnectionState();
      if (offlineMode) {
        disableOfflineMode();
      }
    };
    
    const handleOffline = () => {
      updateConnectionState();
      enableOfflineMode();
    };
    
    const handleConnectionChange = () => {
      updateConnectionState();
    };
    
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    if (connection) {
      connection.addEventListener("change", handleConnectionChange);
    }
    
    // Check connection quality periodically
    const connectionTimer = setInterval(() => {
      updateConnectionState();
      
      // Enable offline mode for very poor connections
      if (connectionState.isOnline && connectionState.effectiveType === "slow-2g" && connectionState.rtt > 2000) {
        enableOfflineMode();
      }
    }, 10000);
    
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      
      if (connection) {
        connection.removeEventListener("change", handleConnectionChange);
      }
      
      clearInterval(connectionTimer);
      
      // Clean up offline resources panel
      const panel = document.getElementById("offline-resources");
      if (panel) {
        panel.remove();
      }
    };
  }, [updateConnectionState, enableOfflineMode, disableOfflineMode, createOfflineResourcesPanel, connectionState, offlineMode]);

  return (
    <div data-offline-mode={offlineMode} data-connection-state={JSON.stringify(connectionState)}>
      {children}
      
      {/* Connection Status Indicator */}
      <div className={`fixed top-4 right-20 z-50 transition-opacity ${connectionState.isOnline ? 'opacity-30 hover:opacity-100' : 'opacity-100'}`}>
        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs ${
          connectionState.isOnline 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            connectionState.isOnline ? 'bg-green-500' : 'bg-red-500'
          }`}></div>
          <span>{connectionState.isOnline ? 'Online' : 'Offline'}</span>
          {connectionState.isOnline && (
            <span className="text-gray-500">({connectionState.effectiveType})</span>
          )}
        </div>
      </div>
      
      {/* Offline Mode Toggle */}
      {process.env.NODE_ENV === "development" && (
        <div className="fixed top-28 left-4 z-50 opacity-20 hover:opacity-100 transition-opacity">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg">
            <button
              onClick={() => offlineMode ? disableOfflineMode() : enableOfflineMode()}
              className="text-xs px-2 py-1 rounded bg-red-100 hover:bg-red-200 transition-colors"
              title="Toggle Offline Mode"
            >
              {offlineMode ? "Exit Offline" : "Test Offline"}
            </button>
          </div>
        </div>
      )}
      
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.offlineRecovery = {
              connectionState: ${JSON.stringify(connectionState)},
              offlineMode: ${offlineMode},
              offlineContent: ${JSON.stringify(offlineContent)}
            };
            
            // Global offline functions
            window.showOfflineResources = function() {
              document.getElementById('offline-resources').style.display = 'flex';
            };
            
            window.getConnectionState = function() {
              return window.offlineRecovery.connectionState;
            };
          `
        }}
      />
    </div>
  );
}
// END: Offline/Disaster Recovery Fallback UI
