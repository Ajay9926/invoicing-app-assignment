"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Paper,
  Button,
  Box,
  Link,
  CircularProgress,
  Alert,
  InputAdornment,
  IconButton,
  LinearProgress,
  Typography,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

import TypographyCommon from "@/components/common/typographyCommon/page";
import FormField from "@/components/common/formField/page";
import DarkButton from "@/components/common/darkButton/page";

export default function SignupPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);
  const [passwordStrength, setPasswordStrength] = useState("weak");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    companyName: "",
    address: "",
    city: "",
    zip: "",
    industry: "",
    currencySymbol: "",
    logo: null,
  });

  const getPasswordStrength = (pass) => {
    if (pass.length < 8) return "weak";
    const hasLetters = /[a-zA-Z]/.test(pass);
    const hasNumbers = /[0-9]/.test(pass);
    if (!hasLetters || !hasNumbers) return "fair";
    if (pass.length >= 12) return "strong";
    return "good";
  };

  const getStrengthValue = () => {
    if (passwordStrength === "weak") return 25;
    if (passwordStrength === "fair") return 50;
    if (passwordStrength === "good") return 75;
    return 100;
  };

  const getStrengthColor = () => {
    if (passwordStrength === "weak") return "#f44336";
    if (passwordStrength === "fair") return "#ff9800";
    if (passwordStrength === "good") return "#2196f3";
    return "#4caf50";
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "Please enter your first name.";

    if (!formData.lastName.trim())
      newErrors.lastName = "Please enter your last name.";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long.";
    } else if (
      !/[a-zA-Z]/.test(formData.password) ||
      !/[0-9]/.test(formData.password)
    ) {
      newErrors.password = "Password must include letters and numbers.";
    }

    if (!formData.companyName.trim())
      newErrors.companyName = "Please enter your company name.";

    if (!formData.address.trim())
      newErrors.address = "Please enter company address.";

    if (!formData.city.trim()) newErrors.city = "Please enter city.";

    if (!formData.zip.trim()) {
      newErrors.zip = "Zip is required.";
    }

    if (!formData.currencySymbol.trim()) {
      newErrors.currencySymbol = "Currency symbol is required.";
    } else if (formData.currencySymbol.length > 5) {
      newErrors.currencySymbol = "Max 5 characters allowed.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });

    if (name === "password") {
      setPasswordStrength(getPasswordStrength(value));
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setErrors({ ...errors, logo: "Logo must be PNG or JPG." });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors({ ...errors, logo: "Logo size exceeds 5 MB." });
      return;
    }

    setErrors({ ...errors, logo: "" });
    setFormData({ ...formData, logo: file });
    setLogoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError("");

    try {
      const fd = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) fd.append(key, value);
      });

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/auth/signup`,
        { method: "POST", body: fd },
      );

      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        if (data?.errors) {
          const backendErrors = {};
          Object.keys(data.errors).forEach((key) => {
            const field = key.charAt(0).toLowerCase() + key.slice(1);
            backendErrors[field] = data.errors[key][0];
          });
          setErrors(backendErrors);
          return;
        }

        if (res.status === 409) {
          setErrors({
            email: "Email already exists.",
          });
          return;
        }

        setError(data?.title || "Signup failed.");
        return;
      }

      localStorage.setItem("token", data.token);
      router.push("/items");
    } catch (err) {
      console.error("Signup error:", err);
      setError("Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Paper elevation={2} className="header">
        <TypographyCommon className="logo-text">📊 InvoiceApp</TypographyCommon>
      </Paper>

      <Box className="page-wrapper">
        <Container maxWidth="lg">
          <TypographyCommon variant="h5" className="title">
            Create Your Account
          </TypographyCommon>

          <TypographyCommon className="subtitle" sx={{ mb: 2 }}>
            Set up your company and start invoicing in minutes.
          </TypographyCommon>

          <Paper elevation={3} className="form-card">
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <Box className="form-grid">
                <Box className="form-grid-child">
                  <TypographyCommon variant="h6" className="section-title">
                    User Information
                  </TypographyCommon>

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    First Name*
                  </TypographyCommon>
                  <FormField
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Enter first name"
                    disabled={loading}
                    error={!!errors.firstName}
                    helperText={errors.firstName}
                  />

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    Last Name*
                  </TypographyCommon>
                  <FormField
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Enter last name"
                    disabled={loading}
                    error={!!errors.lastName}
                    helperText={errors.lastName}
                  />

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    Email*
                  </TypographyCommon>
                  <FormField
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    disabled={loading}
                    error={!!errors.email}
                    helperText={errors.email}
                  />

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    Password*
                  </TypographyCommon>
                  <FormField
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter password"
                    disabled={loading}
                    error={!!errors.password}
                    helperText={errors.password}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />

                  {formData.password && (
                    <Box className="password-strength">
                      <Typography className="password-text">
                        Password strength: {passwordStrength}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={getStrengthValue()}
                        sx={{
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: getStrengthColor(),
                          },
                        }}
                      />
                    </Box>
                  )}
                </Box>

                <Box className="form-grid-child">
                  <TypographyCommon variant="h6" className="section-title">
                    Company Information
                  </TypographyCommon>

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    Company Name*
                  </TypographyCommon>
                  <FormField
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    disabled={loading}
                    placeholder="Enter company name"
                    error={!!errors.companyName}
                    helperText={errors.companyName}
                  />

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    Company Logo*
                  </TypographyCommon>

                  <Box className="logo-row">
                    <span className="logo-preview">
                      {logoPreview ? (
                        <img src={logoPreview} alt="logo" />
                      ) : (
                        <span className="logo-placeholder">📷</span>
                      )}
                    </span>

                    <span className="logo-upload-btn">
                      <Button
                        variant="outlined"
                        component="label"
                        startIcon={<CloudUploadIcon />}
                        fullWidth
                        disabled={loading}
                      >
                        Upload Logo
                        <input
                          hidden
                          type="file"
                          accept="image/png,image/jpeg"
                          onChange={handleLogoChange}
                        />
                      </Button>
                      <Typography className="upload-hint">
                        Max 2–5 MB
                      </Typography>
                    </span>
                  </Box>

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    Address*
                  </TypographyCommon>
                  <FormField
                    name="address"
                    placeholder="Enter company address"
                    value={formData.address}
                    onChange={handleInputChange}
                    disabled={loading}
                    multiline
                    rows={3}
                    error={!!errors.address}
                    helperText={errors.address}
                  />

                  <Box className="half-row">
                    <Box className="half-field">
                      <TypographyCommon className="label" sx={{ mt: 2 }}>
                        City*
                      </TypographyCommon>
                      <FormField
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        disabled={loading}
                        placeholder="Enter city"
                        error={!!errors.city}
                        helperText={errors.city}
                      />
                    </Box>

                    <Box className="half-field">
                      <TypographyCommon className="label" sx={{ mt: 2 }}>
                        Zip Code*
                      </TypographyCommon>
                      <FormField
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        disabled={loading}
                        placeholder="6 digit zip code"
                        error={!!errors.zip}
                        helperText={errors.zip}
                      />
                    </Box>
                  </Box>

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    Industry
                  </TypographyCommon>
                  <FormField
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    disabled={loading}
                    placeholder="Industry Type"
                  />

                  <TypographyCommon className="label" sx={{ mt: 2 }}>
                    Currency Symbol*
                  </TypographyCommon>
                  <FormField
                    name="currencySymbol"
                    value={formData.currencySymbol}
                    onChange={handleInputChange}
                    placeholder="₹, $, €, AED"
                    disabled={loading}
                    error={!!errors.currencySymbol}
                    helperText={errors.currencySymbol}
                  />
                </Box>
              </Box>

              <DarkButton
                text="Sign Up"
                type="submit"
                loading={loading}
                className="login-btn"
                sx={{ mt: 2 }}
                fullWidth
              />
            </Box>

            <Box className="signup-link">
              <TypographyCommon>
                Already have an account?{" "}
                <Link href="/login" className="link">
                  Login
                </Link>
              </TypographyCommon>
            </Box>
          </Paper>
        </Container>
      </Box>

      <Paper elevation={2} className="footer">
        <TypographyCommon variant="caption">
          © 2025 InvoiceApp. All rights reserved.
        </TypographyCommon>
      </Paper>
    </>
  );
}
