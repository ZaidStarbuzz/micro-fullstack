"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Box,
  Button,
  Stack,
  Typography,
  Divider,
  CircularProgress,
  Chip,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { FormConfig, FormValues } from "@/types/form.types";
import { DynamicField } from "./DynamicField";
import { SuccessSnackbar } from "@/components/ui/SuccessSnackbar";
import { saveFormToStorage, buildDefaultValues } from "@/lib/form.utils";

interface DynamicFormProps {
  config: FormConfig;
  storageKey?: string;
}

export const DynamicForm: React.FC<DynamicFormProps> = ({
  config,
  storageKey = "dynamic-form-data",
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const defaultValues = buildDefaultValues(config.fields);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid, isDirty },
  } = useForm<FormValues>({
    defaultValues,
    mode: "onChange",
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);

    // Simulate network delay for realistic UX
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Persist to localStorage
    saveFormToStorage(storageKey, data);

    setIsSubmitting(false);
    setShowSuccess(true);

    // Reset form after success
    setTimeout(() => reset(defaultValues), 500);
  };

  const requiredCount = config.fields.filter(
    (f) => f.validation?.required,
  ).length;

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        autoComplete="off"
      >
        {/* Form header meta info */}
        <Box sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            label={`${config.fields.length} fields`}
            size="small"
            variant="outlined"
            sx={{ fontSize: "0.75rem", borderRadius: "6px" }}
          />
          <Chip
            label={`${requiredCount} required`}
            size="small"
            color="primary"
            variant="outlined"
            sx={{ fontSize: "0.75rem", borderRadius: "6px" }}
          />
        </Box>

        <Divider sx={{ mb: 3.5 }} />

        {/* Dynamic Fields */}
        <Stack spacing={3}>
          {config.fields.map((field) => (
            <DynamicField
              key={field.id}
              field={field}
              control={control}
              errors={errors}
            />
          ))}
        </Stack>

        <Divider sx={{ mt: 4, mb: 3.5 }} />

        {/* Submit Section */}
        <Box>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={isSubmitting || !isDirty}
            endIcon={
              isSubmitting ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <SendIcon />
              )
            }
            sx={{
              py: 1.6,
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "1rem",
              letterSpacing: "0.025em",
              textTransform: "none",
              background: isSubmitting
                ? undefined
                : "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
              boxShadow: "0 4px 14px rgba(25, 118, 210, 0.4)",
              transition: "all 0.2s ease",
              "&:hover": {
                transform: "translateY(-1px)",
                boxShadow: "0 6px 20px rgba(25, 118, 210, 0.5)",
              },
              "&:active": {
                transform: "translateY(0)",
              },
              "&.Mui-disabled": {
                background: undefined,
                opacity: 0.6,
              },
            }}
          >
            {isSubmitting ? "Submitting…" : config.submitLabel || "Submit"}
          </Button>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              display: "block",
              textAlign: "center",
              mt: 2,
              lineHeight: 1.5,
            }}
          >
            Your data is stored securely in your browser's local storage.
            <br />
            By submitting, you agree to our{" "}
            <Typography
              component="span"
              variant="caption"
              color="primary"
              sx={{ cursor: "pointer", textDecoration: "underline" }}
            >
              Terms of Service
            </Typography>{" "}
            and{" "}
            <Typography
              component="span"
              variant="caption"
              color="primary"
              sx={{ cursor: "pointer", textDecoration: "underline" }}
            >
              Privacy Policy
            </Typography>
            .
          </Typography>
        </Box>
      </Box>

      <SuccessSnackbar
        open={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="Account Created!"
        message="Your form data has been saved. Welcome aboard 🎉"
      />
    </>
  );
};
