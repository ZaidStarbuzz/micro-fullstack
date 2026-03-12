'use client';

import React from 'react';
import { Controller, Control, FieldError } from 'react-hook-form';
import { TextField } from '@mui/material';
import { FormField, FormValues } from '@/types/form.types';
import { buildValidationRules } from '@/lib/form.utils';

interface TextFieldRendererProps {
  field: FormField;
  control: Control<FormValues>;
  error?: FieldError;
}

export const TextFieldRenderer: React.FC<TextFieldRendererProps> = ({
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
        <TextField
          {...controllerField}
          id={field.id}
          label={field.label}
          placeholder={field.placeholder}
          helperText={error ? error.message : field.helperText}
          error={!!error}
          fullWidth={field.fullWidth !== false}
          disabled={field.disabled}
          variant="outlined"
          size="medium"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '10px',
              transition: 'all 0.2s ease',
              '&:hover fieldset': {
                borderColor: 'primary.main',
              },
              '&.Mui-focused fieldset': {
                borderWidth: '2px',
              },
            },
            '& .MuiInputLabel-root': {
              fontWeight: 500,
            },
          }}
        />
      )}
    />
  );
};
