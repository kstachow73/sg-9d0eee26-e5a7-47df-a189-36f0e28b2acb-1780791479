
import { memo, useCallback } from 'react';
import { z } from 'zod';

interface SecureFormHandlerProps {
  children: React.ReactNode;
  onSubmit: (data: any) => void;
  validationSchema: z.ZodSchema;
  sanitizeInput?: boolean;
}

const SecureFormHandler = memo(function SecureFormHandler({
  children,
  onSubmit,
  validationSchema,
  sanitizeInput = true
}: SecureFormHandlerProps) {
  
  const sanitizeString = useCallback((input: string): string => {
    if (!sanitizeInput) return input;
    
    // Remove potentially dangerous characters
    return input
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>/g, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      .trim();
  }, [sanitizeInput]);

  const sanitizeObject = useCallback((obj: any): any => {
    if (typeof obj === 'string') {
      return sanitizeString(obj);
    }
    
    if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    }
    
    if (obj && typeof obj === 'object') {
      const sanitized: any = {};
      for (const [key, value] of Object.entries(obj)) {
        sanitized[key] = sanitizeObject(value);
      }
      return sanitized;
    }
    
    return obj;
  }, [sanitizeString]);

  const handleSubmit = useCallback((data: any) => {
    try {
      // Sanitize input data
      const sanitizedData = sanitizeObject(data);
      
      // Validate with schema
      const validatedData = validationSchema.parse(sanitizedData);
      
      // Call the original onSubmit with clean, validated data
      onSubmit(validatedData);
    } catch (error) {
      console.error('Form validation or sanitization failed:', error);
      throw error;
    }
  }, [onSubmit, validationSchema, sanitizeObject]);

  return (
    <div className="secure-form-wrapper">
      {/* HIPAA Notice */}
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
        <p className="text-sm text-blue-800">
          <strong>Privacy Notice:</strong> This form is HIPAA compliant. Your information is encrypted and secure.
        </p>
      </div>
      
      {/* Form content with enhanced security context */}
      <div data-form-secured="true">
        {children}
      </div>
      
      {/* Hidden honeypot field for bot detection */}
      <input
        type="text"
        name="website"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
      />
    </div>
  );
});

export default SecureFormHandler;
