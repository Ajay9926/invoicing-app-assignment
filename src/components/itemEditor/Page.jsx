"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import DarkButton from "../common/darkButton/page";
import TypographyCommon from "../common/typographyCommon/page";

export default function ItemEditor({ open, item, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    saleRate: 0,
    discountPercent: 0,
  });

  const [picturePreview, setPicturePreview] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || "",
        description: item.description || "",
        saleRate: item.saleRate || 0,
        discountPercent: item.discountPercent || 0,
      });
    }
  }, [item]);

  const handlePictureChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setError("PNG or JPG only");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Max 5 MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setPicturePreview(reader.result);
    reader.readAsDataURL(file);
    setError("");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        name === "name" || name === "description"
          ? value
          : parseFloat(value) || 0,
    });
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError("Item name is required");
      return false;
    }
    if (formData.saleRate <= 0) {
      setError("Sale rate must be greater than 0");
      return false;
    }
    if (formData.discountPercent < 0 || formData.discountPercent > 100) {
      setError("Discount must be between 0 and 100");
      return false;
    }
    return true;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    onSave({
      id: item?.id || Date.now(),
      ...formData,
      updatedOn: new Date().toISOString(),
    });

    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: "",
      description: "",
      saleRate: 0,
      discountPercent: 0,
    });
    setPicturePreview(null);
    setError("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle className="item-editor-title">
        New Item
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent className="item-editor-content">
        {error && (
          <TypographyCommon className="item-editor-error">
            {error}
          </TypographyCommon>
        )}

        {/* Item Picture */}
        <Box className="item-picture-wrapper">
          <TypographyCommon className="item-picture-label">
            Item Picture
          </TypographyCommon>

          <Box className="item-picture-row">
            <Box className="item-picture-preview">
              {picturePreview ? (
                <img src={picturePreview} alt="Preview" />
              ) : (
                <TypographyCommon className="item-picture-placeholder">
                  Preview
                </TypographyCommon>
              )}
            </Box>

            <Box>
              <Button variant="outlined" component="label" size="small">
                Choose File
                <input
                  hidden
                  accept="image/png,image/jpeg"
                  type="file"
                  onChange={handlePictureChange}
                />
              </Button>

              <TypographyCommon
                variant="caption"
                sx={{ mt: 1, display: "block" }}
              >
                PNG or JPG, max 5MB
              </TypographyCommon>
            </Box>
          </Box>
        </Box>

        <TextField
          fullWidth
          label="Item Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
          margin="normal"
        />

        <TextField
          fullWidth
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          multiline
          rows={4}
          helperText={`${formData.description.length}/500`}
          margin="normal"
        />

        <Box className="item-price-grid">
          <TextField
            label="Sale Rate"
            name="saleRate"
            type="number"
            value={formData.saleRate}
            onChange={handleInputChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">$</InputAdornment>
              ),
            }}
          />

          <TextField
            label="Discount %"
            name="discountPercent"
            type="number"
            value={formData.discountPercent}
            onChange={handleInputChange}
            InputProps={{
              endAdornment: <InputAdornment position="end">%</InputAdornment>,
            }}
          />
        </Box>
      </DialogContent>

      <DialogActions className="item-editor-actions">
        <DarkButton
          text="Cancel"
          className="simple-btn"
          onClick={handleClose}
        />
        <DarkButton text="Save" className="login-btn" onClick={handleSave} />
      </DialogActions>
    </Dialog>
  );
}
