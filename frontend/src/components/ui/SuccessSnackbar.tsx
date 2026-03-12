'use client';

import React from 'react';
import { Snackbar, Alert, AlertTitle, Slide, SlideProps } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

interface SuccessSnackbarProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message: string;
}

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

export const SuccessSnackbar: React.FC<SuccessSnackbarProps> = ({
  open,
  onClose,
  title = 'Success',
  message,
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={5000}
      onClose={onClose}
      TransitionComponent={SlideTransition}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        onClose={onClose}
        severity="success"
        variant="filled"
        icon={<CheckCircleOutlineIcon />}
        sx={{
          minWidth: 320,
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          '& .MuiAlert-message': {
            width: '100%',
          },
        }}
      >
        <AlertTitle sx={{ fontWeight: 700 }}>{title}</AlertTitle>
        {message}
      </Alert>
    </Snackbar>
  );
};
