
import React, { useState, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { announce } from "@/lib/accessibility";

// Input validation types
export type ValidationRule = {
  test: (value: string) => boolean;
  message: string;
};

export type ValidationOptions = {
  required?: boolean;
  requiredMessage?: string;
  minLength?: number;
  minLengthMessage?: string;
  maxLength?: number;
  maxLengthMessage?: string;
  pattern?: RegExp;
  patternMessage?: string;
  validate?: ValidationRule[];
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
};

interface ValidatedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  validation?: ValidationOptions;
  helperText?: string;
  onValidationChange?: (isValid: boolean) => void;
}

interface ValidatedTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  validation?: ValidationOptions;
  helperText?: string;
  onValidationChange?: (isValid: boolean) => void;
}

/**
 * A validated input component with built-in error handling
 */
export function ValidatedInput({
  id,
  label,
  validation = {},
  helperText,
  onValidationChange,
  ...props
}: ValidatedInputProps) {
  const [value, setValue] = useState(props.defaultValue?.toString() || props.value?.toString() || "");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const {
    required = false,
    requiredMessage = "This field is required",
    minLength,
    minLengthMessage = `Must be at least ${minLength} characters`,
    maxLength,
    maxLengthMessage = `Must be no more than ${maxLength} characters`,
    pattern,
    patternMessage = "Invalid format",
    validate = [],
    validateOnChange = true,
    validateOnBlur = true
  } = validation;

  const validateInput = useCallback(() => {
    // Skip validation if not touched yet
    if (!touched && !isDirty) return true;

    // Required validation
    if (required && (!value || value.trim() === "")) {
      setError(requiredMessage);
      return false;
    }

    // Min length validation
    if (minLength !== undefined && value.length < minLength) {
      setError(minLengthMessage);
      return false;
    }

    // Max length validation
    if (maxLength !== undefined && value.length > maxLength) {
      setError(maxLengthMessage);
      return false;
    }

    // Pattern validation
    if (pattern && !pattern.test(value)) {
      setError(patternMessage);
      return false;
    }

    // Custom validation rules
    for (const rule of validate) {
      if (!rule.test(value)) {
        setError(rule.message);
        return false;
      }
    }

    // All validations passed
    setError(null);
    return true;
  }, [value, required, requiredMessage, minLength, minLengthMessage, maxLength, maxLengthMessage, pattern, patternMessage, validate, touched, isDirty]);

  // Validate on mount and when validation props change
  useEffect(() => {
    const isValid = validateInput();
    if (onValidationChange) {
      onValidationChange(isValid);
    }
  }, [validateInput, onValidationChange, touched, validateOnBlur, validateOnChange, value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    setIsDirty(true);

    if (props.onChange) {
      props.onChange(e);
    }

    if (validateOnChange) {
      setTimeout(() => {
        const isValid = validateInput();
        if (onValidationChange) {
          onValidationChange(isValid);
        }
      }, 0);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setTouched(true);

    if (props.onBlur) {
      props.onBlur(e);
    }

    if (validateOnBlur) {
      const isValid = validateInput();
      if (onValidationChange) {
        onValidationChange(isValid);
      }

      // Announce error to screen readers
      if (error) {
        announce(`Error in field ${label}: ${error}`, "assertive");
      }
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={error ? "text-red-500" : ""}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      
      <Input
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
        className={error ? "border-red-500 focus:ring-red-500" : ""}
        {...props}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      
      {error ? (
        <p id={`${id}-error`} className="text-sm text-red-500" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${id}-helper`} className="text-sm text-gray-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

/**
 * A validated textarea component with built-in error handling
 */
export function ValidatedTextarea({
  id,
  label,
  validation = {},
  helperText,
  onValidationChange,
  ...props
}: ValidatedTextareaProps) {
  const [value, setValue] = useState(props.defaultValue?.toString() || props.value?.toString() || "");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const {
    required = false,
    requiredMessage = "This field is required",
    minLength,
    minLengthMessage = `Must be at least ${minLength} characters`,
    maxLength,
    maxLengthMessage = `Must be no more than ${maxLength} characters`,
    pattern,
    patternMessage = "Invalid format",
    validate = [],
    validateOnChange = true,
    validateOnBlur = true
  } = validation;

  const validateTextarea = useCallback(() => {
    // Skip validation if not touched yet
    if (!touched && !isDirty) return true;

    // Required validation
    if (required && (!value || value.trim() === "")) {
      setError(requiredMessage);
      return false;
    }

    // Min length validation
    if (minLength !== undefined && value.length < minLength) {
      setError(minLengthMessage);
      return false;
    }

    // Max length validation
    if (maxLength !== undefined && value.length > maxLength) {
      setError(maxLengthMessage);
      return false;
    }

    // Pattern validation
    if (pattern && !pattern.test(value)) {
      setError(patternMessage);
      return false;
    }

    // Custom validation rules
    for (const rule of validate) {
      if (!rule.test(value)) {
        setError(rule.message);
        return false;
      }
    }

    // All validations passed
    setError(null);
    return true;
  }, [value, required, requiredMessage, minLength, minLengthMessage, maxLength, maxLengthMessage, pattern, patternMessage, validate, touched, isDirty]);

  // Validate on mount and when validation props change
  useEffect(() => {
    const isValid = validateTextarea();
    if (onValidationChange) {
      onValidationChange(isValid);
    }
  }, [validateTextarea, onValidationChange, touched, validateOnBlur, validateOnChange, value]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    setIsDirty(true);

    if (props.onChange) {
      props.onChange(e);
    }

    if (validateOnChange) {
      setTimeout(() => {
        const isValid = validateTextarea();
        if (onValidationChange) {
          onValidationChange(isValid);
        }
      }, 0);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    setTouched(true);

    if (props.onBlur) {
      props.onBlur(e);
    }

    if (validateOnBlur) {
      const isValid = validateTextarea();
      if (onValidationChange) {
        onValidationChange(isValid);
      }

      // Announce error to screen readers
      if (error) {
        announce(`Error in field ${label}: ${error}`, "assertive");
      }
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className={error ? "text-red-500" : ""}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      
      <Textarea
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
        className={error ? "border-red-500 focus:ring-red-500" : ""}
        {...props}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      
      {error ? (
        <p id={`${id}-error`} className="text-sm text-red-500" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${id}-helper`} className="text-sm text-gray-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

/**
 * A form component that manages validation state for all child inputs
 */
export function ValidatedForm({
  children,
  onSubmit,
  ...props
}: React.FormHTMLAttributes<HTMLFormElement>) {
  const [isValid, setIsValid] = useState(true);
  const [validationMap, setValidationMap] = useState<Record<string, boolean>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Check if all fields are valid
    const allValid = Object.values(validationMap).every(Boolean);
    
    if (allValid && onSubmit) {
      onSubmit(e);
    } else {
      // Focus the first invalid input
      const firstInvalidInput = document.querySelector('[aria-invalid="true"]') as HTMLElement;
      if (firstInvalidInput) {
        firstInvalidInput.focus();
        
        // Announce validation error to screen readers
        const inputId = firstInvalidInput.id;
        const errorElement = document.getElementById(`${inputId}-error`);
        if (errorElement) {
          announce(`Form has errors: ${errorElement.textContent}`, "assertive");
        } else {
          announce("Form has validation errors. Please check the form and try again.", "assertive");
        }
      }
    }
  };

  const handleValidationChange = (id: string, isValid: boolean) => {
    setValidationMap(prev => ({
      ...prev,
      [id]: isValid
    }));
    
    // Update overall form validity
    setIsValid(Object.values({
      ...validationMap,
      [id]: isValid
    }).every(Boolean));
  };

  return (
    <form {...props} onSubmit={handleSubmit} noValidate>
      {children}
    </form>
  );
}
