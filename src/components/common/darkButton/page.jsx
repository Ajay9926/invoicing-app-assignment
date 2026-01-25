"use client";

import React from "react";
import { Button, CircularProgress } from "@mui/material";

export default function DarkButton({
  text,
  loading = false,
  disabled = false,
  type = "button",
  fullWidth = false,
  className = "",
  onClick,
  sx = {},
  startIcon = null,
}) {
  return (
    <Button
      fullWidth={fullWidth}
      type={type}
      variant="contained"
      disabled={disabled || loading}
      onClick={onClick}
      startIcon={!loading ? startIcon : null}
      className={className}
      sx={{
        height: 40,           
        whiteSpace: "nowrap",    
        padding: "0 16px",
        minWidth: "auto",
        ...sx,
      }}
    >
      {loading ? (
        <CircularProgress size={20} color="inherit" />
      ) : (
        text
      )}
    </Button>
  );
}
