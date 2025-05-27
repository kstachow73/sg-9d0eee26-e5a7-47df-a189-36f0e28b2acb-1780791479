// START: aria-live-regions-form-feedback
import { useState, useEffect, useRef } from "react";
import { AlertCircle, CheckCircle, Info, X } from "lucide-react";

interface ARIALiveRegionsProps {
  children: React.ReactNode;
}

interface Announcement {
  id: string;
  message: string;
  type: 'polite' | 'assertive';
  priority: 'low' | 'medium' | 'high';
  timestamp: number;
}

interface FormFeedbackProps {
  fieldName: string;
  error?: string;
  success?: string;
  info?: string;
  isRequired?: boolean;
  showFeedback?: boolean;
}

// Global announcement manager
class AnnouncementManager {
  private static instance: AnnouncementManager;
  private announcements: Announcement[] = [];
  private listeners: ((announcements: Announcement[]) => void)[] = [];

  static getInstance(): AnnouncementManager {
    if (!AnnouncementManager.instance) {
      AnnouncementManager.instance = new AnnouncementManager();
    }
    return AnnouncementManager.instance;
  }

  announce(message: string, type: 'polite' | 'assertive' = 'polite', priority: 'low' | 'medium' | 'high' = 'medium') {
    const announcement: Announcement = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      type,
      priority,
      timestamp: Date.now()
    };

    this.announcements.push(announcement);
    this.notifyListeners();

    // Auto-remove after delay based on priority
    const delay = priority === 'high' ? 8000 : priority === 'medium' ? 5000 : 3000;
    setTimeout(() => {
      this.removeAnnouncement(announcement.id);
    }, delay);

    // Track announcement
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'aria_announcement', {
        event_category: 'accessibility',
        event_label: type,
        announcement_priority: priority
      });
    }
  }

  removeAnnouncement(id: string) {
    this.announcements = this.announcements.filter(a => a.id !== id);
    this.notifyListeners();
  }

  subscribe(listener: (announcements: Announcement[]) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener([...this.announcements]));
  }
}

export default function ARIALiveRegions({ children }: ARIALiveRegionsProps) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const manager = AnnouncementManager.getInstance();

  useEffect(() => {
    const unsubscribe = manager.subscribe(setAnnouncements);
    return unsubscribe;
  }, [manager]);

  const politeAnnouncements = announcements.filter(a => a.type === 'polite');
  const assertiveAnnouncements = announcements.filter(a => a.type === 'assertive');

  return (
    <>
      {children}
      
      {/* Polite announcements - won't interrupt screen reader */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
        role="status"
      >
        {politeAnnouncements.map(announcement => (
          <div key={announcement.id}>
            {announcement.message}
          </div>
        ))}
      </div>

      {/* Assertive announcements - will interrupt screen reader */}
      <div
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
        role="alert"
      >
        {assertiveAnnouncements.map(announcement => (
          <div key={announcement.id}>
            {announcement.message}
          </div>
        ))}
      </div>

      {/* Visual announcements for sighted users */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
        {announcements.map(announcement => (
          <div
            key={announcement.id}
            className={`p-4 rounded-lg shadow-lg border-l-4 bg-white ${
              announcement.priority === 'high' 
                ? 'border-red-500' 
                : announcement.priority === 'medium'
                  ? 'border-yellow-500'
                  : 'border-blue-500'
            } animate-in slide-in-from-right-2 duration-300`}
            role={announcement.type === 'assertive' ? 'alert' : 'status'}
          >
            <div className="flex items-start space-x-3">
              {announcement.priority === 'high' && (
                <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
              )}
              {announcement.priority === 'medium' && (
                <Info className="h-5 w-5 text-yellow-500 mt-0.5" />
              )}
              {announcement.priority === 'low' && (
                <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
              )}
              
              <div className="flex-1">
                <p className="text-sm text-gray-800">{announcement.message}</p>
              </div>
              
              <button
                onClick={() => manager.removeAnnouncement(announcement.id)}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Dismiss announcement"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// Form feedback component with ARIA support
export function FormFeedback({ 
  fieldName, 
  error, 
  success, 
  info, 
  isRequired = false,
  showFeedback = true 
}: FormFeedbackProps) {
  const feedbackId = `${fieldName}-feedback`;
  const errorId = `${fieldName}-error`;
  const successId = `${fieldName}-success`;
  const infoId = `${fieldName}-info`;

  useEffect(() => {
    const manager = AnnouncementManager.getInstance();
    
    if (error && showFeedback) {
      manager.announce(`Error in ${fieldName}: ${error}`, 'assertive', 'high');
    } else if (success && showFeedback) {
      manager.announce(`Success: ${success}`, 'polite', 'medium');
    }
  }, [error, success, fieldName, showFeedback]);

  if (!showFeedback) return null;

  return (
    <div id={feedbackId} className="mt-1 space-y-1">
      {error && (
        <div
          id={errorId}
          role="alert"
          aria-live="assertive"
          className="flex items-center space-x-2 text-sm text-red-600"
        >
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}
      
      {success && !error && (
        <div
          id={successId}
          role="status"
          aria-live="polite"
          className="flex items-center space-x-2 text-sm text-green-600"
        >
          <CheckCircle className="h-4 w-4" />
          <span>{success}</span>
        </div>
      )}
      
      {info && !error && !success && (
        <div
          id={infoId}
          role="status"
          aria-live="polite"
          className="flex items-center space-x-2 text-sm text-blue-600"
        >
          <Info className="h-4 w-4" />
          <span>{info}</span>
        </div>
      )}
      
      {isRequired && (
        <div className="text-xs text-gray-500">
          <span aria-label="required field">* Required field</span>
        </div>
      )}
    </div>
  );
}

// Hook for using announcements
export function useAnnouncements() {
  const manager = AnnouncementManager.getInstance();

  const announce = (message: string, type: 'polite' | 'assertive' = 'polite', priority: 'low' | 'medium' | 'high' = 'medium') => {
    manager.announce(message, type, priority);
  };

  const announceError = (message: string) => {
    announce(message, 'assertive', 'high');
  };

  const announceSuccess = (message: string) => {
    announce(message, 'polite', 'medium');
  };

  const announceInfo = (message: string) => {
    announce(message, 'polite', 'low');
  };

  return {
    announce,
    announceError,
    announceSuccess,
    announceInfo
  };
}

// Enhanced form input with ARIA support
interface AccessibleInputProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  success?: string;
  info?: string;
  isRequired?: boolean;
  placeholder?: string;
  className?: string;
}

export function AccessibleInput({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  success,
  info,
  isRequired = false,
  placeholder,
  className = ""
}: AccessibleInputProps) {
  const inputId = `input-${name}`;
  const feedbackId = `${name}-feedback`;
  
  const describedBy = [
    error ? `${name}-error` : null,
    success ? `${name}-success` : null,
    info ? `${name}-info` : null
  ].filter(Boolean).join(' ');

  return (
    <div className={`space-y-1 ${className}`}>
      <label 
        htmlFor={inputId}
        className="block text-sm font-medium text-sage-700"
      >
        {label}
        {isRequired && (
          <span className="text-red-500 ml-1" aria-label="required">*</span>
        )}
      </label>
      
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={isRequired}
        aria-describedby={describedBy || undefined}
        aria-invalid={error ? 'true' : 'false'}
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-sage-500 focus:border-transparent ${
          error 
            ? 'border-red-300 bg-red-50' 
            : success 
              ? 'border-green-300 bg-green-50'
              : 'border-sage-300'
        }`}
      />
      
      <FormFeedback
        fieldName={label}
        error={error}
        success={success}
        info={info}
        isRequired={isRequired}
        showFeedback={true}
      />
    </div>
  );
}
