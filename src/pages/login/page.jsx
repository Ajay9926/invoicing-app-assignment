"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Paper,
  Button,
  FormControlLabel,
  Checkbox,
  Box,
  Link,
  CircularProgress,
  Alert,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import TypographyCommon from "@/components/common/typographyCommon/page";
import FormField from "@/components/common/formField/page";
import DarkButton from "@/components/common/darkButton/page";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    if (!validateForm()) return;

    setLoading(true);

    fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/Auth/Login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email.trim(),
        password,
      }),
    })
      .then((res) => res.text())
      .then((text) => {
        let data = {};
        try {
          data = JSON.parse(text);
        } catch {
          data = {};
        }

        if (!data || data.error || !data.token) {
          setError(data?.message || "Invalid email or password");
          setLoading(false);
          return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("company", JSON.stringify(data.company));
        setLoading(false);
        router.push("/items");
      })
      .catch(() => {
        setError("Something went wrong");
        setLoading(false);
      });
  };

  return (
    <>
      <Paper elevation={3} className="header">
        <TypographyCommon className="logo-text">📊 InvoiceApp</TypographyCommon>
      </Paper>

      <Box className="login-wrapper">
        <Container maxWidth="sm">
          <TypographyCommon variant="h5" className="title">
            Welcome Back
          </TypographyCommon>

          <TypographyCommon className="subtitle" sx={{ mb: 2 }}>
            Log in to your account.
          </TypographyCommon>

          <Paper elevation={3} className="login-card">
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <TypographyCommon className="label">
                Email Address*
              </TypographyCommon>

              <FormField
                placeholder="Email Address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors({ ...errors, email: "" });
                }}
                disabled={loading}
                error={!!errors.email}
                helperText={errors.email}
              />

              <TypographyCommon className="label" sx={{ mt: 2 }}>
                Password*
              </TypographyCommon>

              <FormField
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors({ ...errors, password: "" });
                }}
                disabled={loading}
                error={!!errors.password}
                helperText={errors.password}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={loading}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <FormControlLabel
                control={
                  <Checkbox
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                }
                label="Remember me"
                className="remember-me"
              />

              <DarkButton
                text="Login"
                type="submit"
                loading={loading}
                className="login-btn"
                sx={{ mt: 2 }}
                fullWidth
              />
            </Box>

            <Box className="signup-link">
              <TypographyCommon>
                Create account{" "}
                <Link href="/signup" className="link">
                  Signup
                </Link>
              </TypographyCommon>
            </Box>
          </Paper>
        </Container>
      </Box>

      <Paper elevation={3} className="footer">
        <TypographyCommon variant="caption">
          © 2025 InvoiceApp. All rights reserved.
        </TypographyCommon>
      </Paper>
    </>
  );
}
