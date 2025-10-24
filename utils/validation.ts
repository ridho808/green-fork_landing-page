export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  message?: string;
}

export interface ValidationRules {
  [key: string]: ValidationRule;
}

export function validateField(value: string, rules: ValidationRule): string | null {
  if (rules.required && !value.trim()) {
    return rules.message || 'This field is required';
  }

  if (rules.minLength && value.length < rules.minLength) {
    return rules.message || `Minimum ${rules.minLength} characters required`;
  }

  if (rules.maxLength && value.length > rules.maxLength) {
    return rules.message || `Maximum ${rules.maxLength} characters allowed`;
  }

  if (rules.pattern && !rules.pattern.test(value)) {
    return rules.message || 'Invalid format';
  }

  return null;
}

export function validateForm(formData: Record<string, string>, rules: ValidationRules): Record<string, string> {
  const errors: Record<string, string> = {};

  Object.keys(rules).forEach(field => {
    const error = validateField(formData[field] || '', rules[field]);
    if (error) {
      errors[field] = error;
    }
  });

  return errors;
}

// Common validation rules
export const validationRules = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z\s]+$/,
    message: 'Please enter a valid name (2-50 characters, letters only)',
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address',
  },
  phone: {
    pattern: /^[\d\s\-\+\(\)]+$/,
    message: 'Please enter a valid phone number',
  },
  guests: {
    required: true,
    pattern: /^[1-9]\d*$/,
    message: 'Please select number of guests',
  },
  date: {
    required: true,
    message: 'Please select a date',
  },
  time: {
    required: true,
    message: 'Please select a time',
  },
  message: {
    maxLength: 500,
    message: 'Message must be less than 500 characters',
  },
} as const;