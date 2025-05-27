
// START: Consent-Based Adaptive Forms
import { useState, useEffect, useCallback } from "react";

interface FormState {
  isMinimized: boolean;
  userEngaged: boolean;
  consentLevel: "none" | "basic" | "full";
  fieldVisibility: Record<string, boolean>;
  adaptiveLabels: Record<string, string>;
}

export default function ConsentBasedAdaptiveForms({ children }: { children: React.ReactNode }) {
  const [formStates, setFormStates] = useState<Record<string, FormState>>({});

  const initializeForm = useCallback((formId: string) => {
    setFormStates(prev => ({
      ...prev,
      [formId]: {
        isMinimized: true,
        userEngaged: false,
        consentLevel: "none",
        fieldVisibility: {},
        adaptiveLabels: {}
      }
    }));
  }, []);

  const updateFormState = useCallback((formId: string, updates: Partial<FormState>) => {
    setFormStates(prev => ({
      ...prev,
      [formId]: {
        ...prev[formId],
        ...updates
      }
    }));
  }, []);

  const expandForm = useCallback((formId: string) => {
    const form = document.getElementById(formId);
    if (!form) return;

    updateFormState(formId, { 
      isMinimized: false, 
      userEngaged: true,
      consentLevel: "basic"
    });

    // Smooth expansion animation
    form.style.transition = "all 0.5s ease-out";
    form.style.maxHeight = "none";
    form.style.opacity = "1";

    // Show basic fields first
    const basicFields = form.querySelectorAll("[data-field-type='basic']");
    basicFields.forEach((field, index) => {
      setTimeout(() => {
        (field as HTMLElement).style.opacity = "1";
        (field as HTMLElement).style.transform = "translateY(0)";
      }, index * 100);
    });
  }, [updateFormState]);

  const showAdvancedFields = useCallback((formId: string) => {
    const form = document.getElementById(formId);
    if (!form) return;

    updateFormState(formId, { consentLevel: "full" });

    // Show consent message
    const consentMessage = document.createElement("div");
    consentMessage.className = "bg-sage-50 border border-sage-200 rounded-lg p-4 mb-4 animate-slide-down";
    consentMessage.innerHTML = `
      <div class="flex items-start space-x-3">
        <svg class="w-5 h-5 text-sage-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
        </svg>
        <div>
          <h4 class="font-medium text-sage-900">Additional Information</h4>
          <p class="text-sm text-sage-700 mt-1">
            We'd like to collect some additional information to better serve you. 
            This information is optional and will be kept confidential.
          </p>
          <div class="mt-3 flex space-x-3">
            <button onclick="this.closest('.bg-sage-50').nextElementSibling.style.display='block'; this.closest('.bg-sage-50').remove();" 
                    class="text-sm bg-sage-600 text-white px-3 py-1 rounded hover:bg-sage-700 transition-colors">
              Continue
            </button>
            <button onclick="this.closest('.bg-sage-50').remove();" 
                    class="text-sm text-sage-600 hover:text-sage-800 transition-colors">
              Skip
            </button>
          </div>
        </div>
      </div>
    `;

    const advancedFieldsContainer = form.querySelector("[data-field-group='advanced']");
    if (advancedFieldsContainer) {
      form.insertBefore(consentMessage, advancedFieldsContainer);
    }
  }, [updateFormState]);

  const adaptFormLabels = useCallback((formId: string, userInput: string) => {
    const form = document.getElementById(formId);
    if (!form) return;

    // Analyze user input to provide contextual labels
    const labels: Record<string, string> = {};

    if (userInput.toLowerCase().includes("anxiety")) {
      labels.concern = "What specific anxiety symptoms are you experiencing?";
      labels.goals = "What would you like to achieve in managing your anxiety?";
    } else if (userInput.toLowerCase().includes("depression")) {
      labels.concern = "How has depression been affecting your daily life?";
      labels.goals = "What aspects of your mood would you like to improve?";
    } else if (userInput.toLowerCase().includes("relationship")) {
      labels.concern = "What relationship challenges are you facing?";
      labels.goals = "What would a healthier relationship look like to you?";
    }

    // Update labels dynamically
    Object.entries(labels).forEach(([fieldName, label]) => {
      const field = form.querySelector(`[name="${fieldName}"]`);
      const labelElement = form.querySelector(`label[for="${fieldName}"]`);
      
      if (labelElement) {
        labelElement.textContent = label;
        labelElement.classList.add("animate-pulse");
        setTimeout(() => {
          labelElement.classList.remove("animate-pulse");
        }, 1000);
      }
    });

    updateFormState(formId, { adaptiveLabels: labels });
  }, [updateFormState]);

  const handleFormInteraction = useCallback((e: Event) => {
    const target = e.target as HTMLElement;
    const form = target.closest("form");
    
    if (!form || !form.id) return;

    const formId = form.id;
    const currentState = formStates[formId];

    if (!currentState) {
      initializeForm(formId);
      return;
    }

    // Expand form on first interaction
    if (currentState.isMinimized && (e.type === "focus" || e.type === "click")) {
      expandForm(formId);
    }

    // Show advanced fields after basic engagement
    if (currentState.consentLevel === "basic" && e.type === "input") {
      const basicFields = form.querySelectorAll("[data-field-type='basic']");
      const filledBasicFields = Array.from(basicFields).filter(field => 
        (field as HTMLInputElement).value.trim() !== ""
      );

      if (filledBasicFields.length >= 2) {
        showAdvancedFields(formId);
      }
    }

    // Adapt labels based on input
    if (e.type === "input" && target.tagName === "TEXTAREA") {
      const input = (target as HTMLTextAreaElement).value;
      if (input.length > 20) {
        adaptFormLabels(formId, input);
      }
    }
  }, [formStates, initializeForm, expandForm, showAdvancedFields, adaptFormLabels]);

  useEffect(() => {
    // Initialize all forms on page load
    const forms = document.querySelectorAll("form[id]");
    forms.forEach(form => {
      const formId = form.id;
      initializeForm(formId);

      // Set initial minimized state
      (form as HTMLElement).style.maxHeight = "120px";
      (form as HTMLElement).style.overflow = "hidden";
      (form as HTMLElement).style.opacity = "0.8";

      // Hide advanced fields initially
      const advancedFields = form.querySelectorAll("[data-field-type='advanced']");
      advancedFields.forEach(field => {
        (field as HTMLElement).style.opacity = "0";
        (field as HTMLElement).style.transform = "translateY(20px)";
        (field as HTMLElement).style.transition = "all 0.3s ease";
      });
    });

    // Add event listeners
    const events = ["focus", "click", "input", "change"];
    events.forEach(event => {
      document.addEventListener(event, handleFormInteraction, true);
    });

    // Add CSS for animations
    const style = document.createElement("style");
    style.textContent = `
      @keyframes slide-down {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      .animate-slide-down {
        animation: slide-down 0.3s ease-out;
      }
      
      .form-field-hidden {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
      }
      
      .form-field-visible {
        opacity: 1;
        transform: translateY(0);
        transition: all 0.3s ease;
      }
      
      .consent-form {
        transition: max-height 0.5s ease-out, opacity 0.3s ease;
      }
      
      .consent-form.minimized {
        max-height: 120px;
        overflow: hidden;
        opacity: 0.8;
      }
      
      .consent-form.expanded {
        max-height: none;
        opacity: 1;
      }
    `;
    document.head.appendChild(style);

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleFormInteraction, true);
      });
      document.head.removeChild(style);
    };
  }, [handleFormInteraction, initializeForm]);

  return (
    <div data-consent-forms={JSON.stringify(formStates)}>
      {children}
      
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.consentForms = ${JSON.stringify(formStates)};
            
            // Global form utilities
            window.expandForm = function(formId) {
              const event = new CustomEvent('expandForm', { detail: { formId } });
              document.dispatchEvent(event);
            };
            
            window.getFormState = function(formId) {
              return window.consentForms[formId];
            };
          `
        }}
      />
    </div>
  );
}
// END: Consent-Based Adaptive Forms
