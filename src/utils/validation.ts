import type { FormField, ValidationRule } from '../redux/formBuilderSlice';

/**
 * Validates a single field value against all of its validation rules
 * @param value The field value to validate
 * @param field The field configuration containing validation rules
 * @returns Error message if validation fails, or empty string if passes
 */
export const validateField = (value: any, field: FormField): string => {
  // Skip validation for derived fields
  if (field.isDerived) {
    return '';
  }

  // If field is required but empty
  if (field.required && (value === undefined || value === null || value === '')) {
    return 'This field is required';
  }

  // If value is empty and not required, skip other validations
  if (value === undefined || value === null || value === '') {
    return '';
  }

  // Apply each validation rule
  for (const rule of field.validationRules) {
    const error = applyValidationRule(value, rule, field.type);
    if (error) {
      return error;
    }
  }

  return '';
};

/**
 * Applies a specific validation rule to a value
 * @param value The value to validate
 * @param rule The validation rule to apply
 * @param fieldType The type of field being validated
 * @returns Error message if validation fails, or empty string if passes
 */
const applyValidationRule = (value: any, rule: ValidationRule, fieldType: string): string => {
  switch (rule.type) {
    case 'required':
      if (value === undefined || value === null || value === '') {
        return rule.message;
      }
      break;

    case 'minLength':
      if (typeof value === 'string' && value.length < (rule.value as number)) {
        return rule.message;
      }
      break;

    case 'maxLength':
      if (typeof value === 'string' && value.length > (rule.value as number)) {
        return rule.message;
      }
      break;

    case 'email':
      // Basic email validation regex
      const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
      if (typeof value === 'string' && !emailRegex.test(value)) {
        return rule.message;
      }
      break;

    case 'password':
      // Password must contain at least 8 characters, one letter, and one number
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
      if (typeof value === 'string' && !passwordRegex.test(value)) {
        return rule.message;
      }
      break;

    case 'custom':
      // For custom validation logic
      if (rule.value && typeof rule.value === 'function') {
        try {
          const isValid = rule.value(value);
          if (!isValid) {
            return rule.message;
          }
        } catch (error) {
          console.error('Error in custom validation function:', error);
          return 'Validation error';
        }
      }
      break;
  }

  return '';
};

/**
 * Validates an entire form's values
 * @param values Form values as key-value pairs
 * @param fields Form field definitions
 * @returns Object with field names as keys and error messages as values
 */
export const validateForm = (values: Record<string, any>, fields: FormField[]): Record<string, string> => {
  const errors: Record<string, string> = {};

  fields.forEach((field) => {
    const value = values[field.name];
    const error = validateField(value, field);
    if (error) {
      errors[field.name] = error;
    }
  });

  return errors;
};
