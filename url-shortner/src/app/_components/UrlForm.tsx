"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  Button,
  Alert,
} from "@mui/material";
import { ShortenedURL } from "@/lib/types";
import {
  validateUrl,
  validateShortCode,
  generateShortCode,
} from "@/lib/validators";

interface UrlFormProps {
  onAdd: (url: ShortenedURL) => void;
  existingCodes: string[];
}

export default function UrlForm({ onAdd, existingCodes }: UrlFormProps) {
  const [formData, setFormData] = useState({
    originalUrl: "",
    customShortCode: "",
    validityPeriod: 30,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState("");

  const handleChange = (field: string, value: string | number) => {
    setFormData((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  };

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!formData.originalUrl) e.originalUrl = "URL is required";
    else if (!validateUrl(formData.originalUrl))
      e.originalUrl = "Enter a valid URL";

    if (formData.customShortCode) {
      if (!validateShortCode(formData.customShortCode))
        e.customShortCode = "3-10 alphanumeric characters only";
      else if (existingCodes.includes(formData.customShortCode))
        e.customShortCode = "Short code already taken";
    }

    if (formData.validityPeriod < 1)
      e.validityPeriod = "Must be at least 1 minute";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const shortCode = formData.customShortCode || generateShortCode();
    const createdAt = new Date();
    const expiryDate = new Date(
      createdAt.getTime() + formData.validityPeriod * 60 * 1000
    );

    onAdd({
      id: Date.now().toString(),
      originalUrl: formData.originalUrl,
      shortCode,
      customShortCode: formData.customShortCode || undefined,
      validityPeriod: formData.validityPeriod,
      createdAt,
      expiryDate,
      clickCount: 0,
    });

    setSuccess("URL shortened successfully!");
    setFormData({ originalUrl: "", customShortCode: "", validityPeriod: 30 });
    setTimeout(() => setSuccess(""), 4000);
  };

  return (
    <Card sx={{ mb: 4 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Create Short URL
        </Typography>
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid>
              <TextField
                fullWidth
                label="Original URL"
                value={formData.originalUrl}
                onChange={(e) => handleChange("originalUrl", e.target.value)}
                error={!!errors.originalUrl}
                helperText={
                  errors.originalUrl || "Enter the URL you want to shorten"
                }
                placeholder="https://example.com"
              />
            </Grid>
            <Grid>
              <TextField
                fullWidth
                label="Custom Short Code (Optional)"
                value={formData.customShortCode}
                onChange={(e) =>
                  handleChange("customShortCode", e.target.value)
                }
                error={!!errors.customShortCode}
                helperText={
                  errors.customShortCode ||
                  "Leave blank for auto-generated code"
                }
              />
            </Grid>
            <Grid>
              <TextField
                fullWidth
                type="number"
                label="Validity (minutes)"
                value={formData.validityPeriod}
                onChange={(e) =>
                  handleChange("validityPeriod", parseInt(e.target.value) || 30)
                }
                error={!!errors.validityPeriod}
                helperText={errors.validityPeriod}
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid>
              <Button type="submit" variant="contained" fullWidth size="large">
                Shorten URL
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
}
