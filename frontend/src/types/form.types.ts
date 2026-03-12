export type FieldType = 'TEXT' | 'LIST' | 'RADIO';

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  patternMessage?: string;
  min?: number;
  max?: number;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  name: string;
  placeholder?: string;
  helperText?: string;
  defaultValue?: string;
  options?: SelectOption[]; // For LIST and RADIO types
  validation?: ValidationRule;
  fullWidth?: boolean;
  disabled?: boolean;
}

export interface FormConfig {
  id: string;
  title: string;
  subtitle?: string;
  fields: FormField[];
  submitLabel?: string;
}

export type FormValues = Record<string, string>;
