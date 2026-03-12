'use client';

import React from 'react';
import { Control, FieldErrors } from 'react-hook-form';
import { FormField, FormValues } from '@/types/form.types';
import { TextFieldRenderer } from './TextFieldRenderer';
import { ListFieldRenderer } from './ListFieldRenderer';
import { RadioFieldRenderer } from './RadioFieldRenderer';

interface DynamicFieldProps {
  field: FormField;
  control: Control<FormValues>;
  errors: FieldErrors<FormValues>;
}

/**
 * DynamicField acts as a router: it reads the `type` property from
 * the JSON config and delegates rendering to the appropriate component.
 * Adding a new field type only requires adding a new case here and
 * creating the corresponding renderer — zero changes elsewhere.
 */
export const DynamicField: React.FC<DynamicFieldProps> = ({
  field,
  control,
  errors,
}) => {
  const error = errors[field.name];

  switch (field.type) {
    case 'TEXT':
      return (
        <TextFieldRenderer
          field={field}
          control={control}
          error={error as any}
        />
      );

    case 'LIST':
      return (
        <ListFieldRenderer
          field={field}
          control={control}
          error={error as any}
        />
      );

    case 'RADIO':
      return (
        <RadioFieldRenderer
          field={field}
          control={control}
          error={error as any}
        />
      );

    default:
      console.warn(`Unknown field type: ${(field as any).type}`);
      return null;
  }
};
