"use client";

import { Typography } from "@mui/material";

export default function TypographyCommon({
  variant = "body2",
  children,
  className = "",
  sx = {}
}) {
  return (
    <Typography variant={variant} className={className} sx={sx}>
      {children}
    </Typography>
  );
}
