"use client";

import { TextField } from "@mui/material";

export default function FormField({
  label,
  type = "text",
  value,
  onChange,
  disabled = false,
  placeholder = "",
  InputProps,
  multiline = false,
  rows,
  error = false,
  helperText = "",
  name,
}) {
  return (
    <TextField
      fullWidth
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
      margin="dense"
      multiline={multiline}
      rows={rows}
      error={error}
      helperText={helperText}
      InputProps={InputProps}
    />
  );
}
