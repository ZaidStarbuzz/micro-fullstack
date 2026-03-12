'use client';

import React from 'react';
import { Controller, Control, FieldError } from 'react-hook-form';
import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormHelperText,
} from '@mui/material';
import { FormField, FormValues } from '@/types/form.types';
import { buildValidationRules } from '@/lib/form.utils';

interface RadioFieldRendererProps {
  field: FormField;
  control: Control<FormValues>;
  error?: FieldError;
}

export const RadioFieldRenderer: React.FC<RadioFieldRendererProps> = ({
  field,
  control,
  error,
}) => {
  const validationRules = buildValidationRules(field.validation, field.label);

  return (
    <Controller
      name={field.name}
      control={control}
      defaultValue={field.defaultValue ?? ''}
      rules={validationRules}
      render={({ field: controllerField }) => (
        <FormControl
          component="fieldset"
          error={!!error}
          disabled={field.disabled}
          fullWidth={field.fullWidth !== false}
        >
          <FormLabel
            component="legend"
            sx={{
              fontWeight: 600,
              fontSize: '0.875rem',
              mb: 0.5,
              color: error ? 'error.main' : 'text.primary',
              '&.Mui-focused': { color: 'text.primary' },
            }}
          >
            {field.label}
            {field.validation?.required && (
              <span style={{ color: '#d32f2f', marginLeft: 4 }}>*</span>
            )}
          </FormLabel>
          <RadioGroup {...controllerField} row={false}>
            {field.options?.map((option) => (
              <FormControlLabel
                key={option.value}
                value={option.value}
                control={
                  <Radio
                    size="small"
                    sx={{
                      '&.Mui-checked': { color: 'primary.main' },
                    }}
                  />
                }
                label={option.label}
                sx={{
                  mb: 0.25,
                  '& .MuiFormControlLabel-label': {
                    fontSize: '0.9rem',
                  },
                }}
              />
            ))}
          </RadioGroup>
          <FormHelperText sx={{ mt: 0.5 }}>
            {error ? error.message : field.helperText}
          </FormHelperText>
        </FormControl>
      )}
    />
  );
};
