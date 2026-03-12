import { RegisterOptions } from 'react-hook-form';
import { ValidationRule } from '@/types/form.types';

/**
 * Converts a FormField's ValidationRule config into
 * react-hook-form's RegisterOptions for consistent validation.
 */
export function buildValidationRules(
  validation?: ValidationRule,
  fieldLabel?: string,
): RegisterOptions {
  if (!validation) return {};

  const rules: RegisterOptions = {};
  const label = fieldLabel || 'This field';

  if (validation.required) {
    rules.required = `${label} is required`;
  }

  if (validation.minLength !== undefined) {
    rules.minLength = {
      value: validation.minLength,
      message: `${label} must be at least ${validation.minLength} characters`,
    };
  }

  if (validation.maxLength !== undefined) {
    rules.maxLength = {
      value: validation.maxLength,
      message: `${label} must not exceed ${validation.maxLength} characters`,
    };
  }

  if (validation.min !== undefined) {
    rules.min = {
      value: validation.min,
      message: `${label} must be at least ${validation.min}`,
    };
  }

  if (validation.max !== undefined) {
    rules.max = {
      value: validation.max,
      message: `${label} must be at most ${validation.max}`,
    };
  }

  if (validation.pattern) {
    rules.pattern = {
      value: new RegExp(validation.pattern),
      message: validation.patternMessage || `${label} format is invalid`,
    };
  }

  return rules;
}

/**
 * Builds default values from form field config
 */
export function buildDefaultValues(
  fields: Array<{ name: string; defaultValue?: string }>,
): Record<string, string> {
  return fields.reduce(
    (acc, field) => ({
      ...acc,
      [field.name]: field.defaultValue ?? '',
    }),
    {},
  );
}

/**
 * Saves form data to localStorage with timestamp
 */
export function saveFormToStorage(
  key: string,
  data: Record<string, string>,
): void {
  try {
    const payload = {
      data,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify(payload));
  } catch (error) {
    console.error('Failed to save form data to localStorage:', error);
  }
}

/**
 * Loads form data from localStorage
 */
export function loadFormFromStorage(
  key: string,
): { data: Record<string, string>; savedAt: string } | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
