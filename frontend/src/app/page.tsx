"use client";

import React from "react";
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Avatar,
  Divider,
  Stack,
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { DynamicForm } from "@/components/form/DynamicForm";
import { formConfig } from "@/config/form.config";

export default function HomePage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f5f6f8ff 0%, #989799ff 50%, #5f6164ff 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 4, md: 6 },
        px: 2,
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-30%",
          right: "-20%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.05)",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: "-20%",
          left: "-15%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.04)",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        {/* Branding Header */}
        {/* <Stack
          direction="row"
          alignItems="center"
          justifyContent="center"
          spacing={1.5}
          sx={{ mb: 4 }}
        >
          <Avatar
            sx={{
              bgcolor: "rgba(255,255,255,0.2)",
              width: 44,
              height: 44,
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            <AutoAwesomeIcon sx={{ color: "white", fontSize: 22 }} />
          </Avatar>
          <Typography
            variant="h6"
            sx={{
              color: "white",
              fontWeight: 800,
              letterSpacing: "-0.3px",
            }}
          >
            Create User
          </Typography>
        </Stack> */}

        {/* Main Card */}
        <Card
          elevation={0}
          sx={{
            borderRadius: "24px",
            boxShadow:
              "0 25px 50px -12px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.05)",
            overflow: "visible",
            backdropFilter: "blur(10px)",
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            {/* Card Header */}
            <Box sx={{ mb: 1 }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  fontWeight: 800,
                  color: "text.primary",
                  mb: 0.75,
                  fontSize: { xs: "1.75rem", sm: "2rem" },
                }}
              >
                {formConfig.title}
              </Typography>
              {formConfig.subtitle && (
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ lineHeight: 1.6 }}
                >
                  {formConfig.subtitle}
                </Typography>
              )}
            </Box>

            {/* Dynamic Form */}
            <DynamicForm config={formConfig} storageKey="signup-form-data" />
          </CardContent>
        </Card>

        {/* Footer note */}
        <Typography
          variant="caption"
          sx={{
            display: "block",
            textAlign: "center",
            mt: 3,
            color: "rgba(255,255,255,0.65)",
            lineHeight: 1.6,
          }}
        >
          Built with Next.js · Material UI · React Hook Form
          <br />
          Dynamic JSON-driven form architecture
        </Typography>
      </Container>
    </Box>
  );
}
