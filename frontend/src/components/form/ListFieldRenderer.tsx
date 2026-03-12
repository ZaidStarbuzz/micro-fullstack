'use client';

import React from 'react';
import { Controller, Control, FieldError } from 'react-hook-form';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from '@mui/material';
import { FormField, FormValues } from '@/types/form.types';
import { buildValidationRules } from '@/lib/form.utils';

interface ListFieldRendererProps {
  field: FormField;
  control: Control<FormValues>;
  error?: FieldError;
}

export const ListFieldRenderer: React.FC<ListFieldRendererProps> = ({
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
          fullWidth={field.fullWidth !== false}
          error={!!error}
          disabled={field.disabled}
          variant="outlined"
        >
          <InputLabel
            id={`${field.id}-label`}
            sx={{ fontWeight: 500 }}
          >
            {field.label}
          </InputLabel>
          <Select
            {...controllerField}
            labelId={`${field.id}-label`}
            id={field.id}
            label={field.label}
            sx={{
              borderRadius: '10px',
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'primary.main',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderWidth: '2px',
              },
            }}
          >
            <MenuItem value="" disabled>
              <em>Select an option</em>
            </MenuItem>
            {field.options?.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          <FormHelperText>
            {error ? error.message : field.helperText}
          </FormHelperText>
        </FormControl>
      )}
    />
  );
};
