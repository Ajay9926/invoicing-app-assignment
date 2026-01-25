"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Container,
  Menu,
  MenuItem,
  Avatar,
} from "@mui/material";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState(null);
  const [company, setCompany] = useState({ companyName: "" });
  const [user, setUser] = useState({ firstName: "", lastName: "", email: "" });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedCompany = JSON.parse(localStorage.getItem("company") || "{}");
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    setCompany(storedCompany);
    setUser(storedUser);
  }, []);

  const isAuthPage = pathname === "/login" || pathname === "/signup";
  if (!mounted || isAuthPage) return null;

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("company");
    handleMenuClose();
    router.replace("/login");
  };

  const navItems = [
    { label: "Items", href: "/items" },
    { label: "Invoices", href: "/invoices" },
  ];

  return (
    <AppBar position="sticky" className="navbar">
      <Container maxWidth="xl">
        <Toolbar disableGutters className="navbar-toolbar">
          <Typography
            variant="h6"
            className="navbar-brand"
            onClick={() => router.push("/items")}
          >
            📊 InvoiceApp
          </Typography>

          <Box className="nav-links">
            {navItems.map((item) => (
              <Button
                key={item.href}
                onClick={() => router.push(item.href)}
                className={`nav-link ${pathname === item.href ? "active" : ""}`}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <Box className="user-section">
            <Typography className="company-name">
              {company.companyName}
            </Typography>

            <Avatar onClick={handleMenuClick} className="user-avatar">
              {user.firstName?.charAt(0) || "U"}
            </Avatar>
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem className="user-menu-item">
              {user.firstName} {user.lastName}
            </MenuItem>
            <MenuItem className="user-menu-item">{user.email}</MenuItem>
            <MenuItem onClick={handleLogout} className="logout">
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
}