"use client";

import React from "react";
import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  Select,
  MenuItem,
  IconButton,
  Typography,
  InputAdornment,
  Container,
} from "@mui/material";
import { Delete as DeleteIcon, Add as AddIcon } from "@mui/icons-material";
import Navbar from "../navbar/page";

const sampleItems = [
  { value: "headphones", label: "Wireless Headphones - $199.99" },
  { value: "design", label: "Design Consultation - $150.00" },
  { value: "chair", label: "Office Chair - $299.99" },
];

export default function InvoicesEditor({ onSave }) {
  const [formData, setFormData] = useState({
    invoiceNo: "INV-001",
    invoiceDate: new Date().toISOString().split("T")[0],
    customerName: "",
    city: "",
    address: "",
    notes: "",
    lineItems: [
      {
        id: "1",
        item: "",
        description: "",
        quantity: 0,
        rate: 0,
        discount: 0,
        amount: 0,
      },
    ],
    subtotal: 0,
    tax: 0,
    total: 0,
  });

  const [taxRate, setTaxRate] = useState(0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleLineItemChange = (id, field, value) => {
    const updatedItems = formData.lineItems.map((item) => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === "quantity" || field === "rate" || field === "discount") {
          const qty = field === "quantity" ? value : updated.quantity;
          const rate = field === "rate" ? value : updated.rate;
          const discount = field === "discount" ? value : updated.discount;
          updated.amount = qty * rate * (1 - discount / 100);
        }
        return updated;
      }
      return item;
    });

    setFormData({ ...formData, lineItems: updatedItems });
    calculateTotals(updatedItems);
  };

  const calculateTotals = (items) => {
    const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
    const tax = subtotal * (taxRate / 100);
    const total = subtotal + tax;

    setFormData((prev) => ({
      ...prev,
      subtotal: Math.round(subtotal * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      total: Math.round(total * 100) / 100,
    }));
  };

  const handleAddRow = () => {
    const newItem = {
      id: Date.now().toString(),
      item: "",
      description: "",
      quantity: 0,
      rate: 0,
      discount: 0,
      amount: 0,
    };
    const updatedItems = [...formData.lineItems, newItem];
    setFormData({ ...formData, lineItems: updatedItems });
  };

  const handleDeleteRow = (id) => {
    const updatedItems = formData.lineItems.filter((item) => item.id !== id);
    setFormData({ ...formData, lineItems: updatedItems });
    calculateTotals(updatedItems);
  };

  return (
    <>
      <Navbar />

      <Box sx={{ minHeight: "100vh", backgroundColor: "#f5f5f5", py: 3 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              New Invoice
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button variant="outlined">Cancel</Button>
              <Button
                variant="contained"
                sx={{ backgroundColor: "#424242" }}
                onClick={() => onSave?.(formData)}
              >
                Save
              </Button>
            </Box>
          </Box>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Invoice Details
            </Typography>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Invoice No"
                  name="invoiceNo"
                  value={formData.invoiceNo}
                  onChange={handleInputChange}
                  disabled
                />
                <Typography
                  variant="caption"
                  sx={{ color: "#666", display: "block", mt: 0.5 }}
                >
                  Auto next available number
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Invoice Date"
                  name="invoiceDate"
                  type="date"
                  value={formData.invoiceDate}
                  onChange={handleInputChange}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
            </Grid>

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Customer Name"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  placeholder="Enter customer name"
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Enter city"
                />
              </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter address"
                  multiline
                  rows={2}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Additional notes"
                  multiline
                  rows={2}
                />
              </Grid>
            </Grid>
          </Paper>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Line Items
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  size="small"
                  onClick={handleAddRow}
                >
                  Add Row
                </Button>
                <Button variant="outlined" size="small">
                  Copy
                </Button>
                <Button variant="outlined" size="small" color="error">
                  Delete
                </Button>
              </Box>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, width: "5%" }}>
                      S.No
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, width: "20%" }}>
                      Item
                    </TableCell>
                    <TableCell sx={{ fontWeight: 600, width: "30%" }}>
                      Description
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: 600, width: "10%", textAlign: "right" }}
                    >
                      Qty
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: 600, width: "10%", textAlign: "right" }}
                    >
                      Rate
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: 600, width: "10%", textAlign: "right" }}
                    >
                      Disc %
                    </TableCell>
                    <TableCell
                      sx={{ fontWeight: 600, width: "10%", textAlign: "right" }}
                    >
                      Amount
                    </TableCell>
                    <TableCell sx={{ width: "5%" }}></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {formData.lineItems.map((item, index) => (
                    <TableRow key={item.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>
                        <Select
                          value={item.item}
                          onChange={(e) =>
                            handleLineItemChange(
                              item.id,
                              "item",
                              e.target.value,
                            )
                          }
                          size="small"
                          fullWidth
                        >
                          <MenuItem value="">Select item...</MenuItem>
                          {sampleItems.map((opt) => (
                            <MenuItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </TableCell>
                      <TableCell>
                        <TextField
                          value={item.description}
                          onChange={(e) =>
                            handleLineItemChange(
                              item.id,
                              "description",
                              e.target.value,
                            )
                          }
                          placeholder="Description"
                          size="small"
                          fullWidth
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell align="right">
                        <TextField
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            handleLineItemChange(
                              item.id,
                              "quantity",
                              parseFloat(e.target.value) || 0,
                            )
                          }
                          size="small"
                          inputProps={{ step: "0.01" }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <TextField
                          type="number"
                          value={item.rate}
                          onChange={(e) =>
                            handleLineItemChange(
                              item.id,
                              "rate",
                              parseFloat(e.target.value) || 0,
                            )
                          }
                          size="small"
                          inputProps={{ step: "0.01" }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <TextField
                          type="number"
                          value={item.discount}
                          onChange={(e) =>
                            handleLineItemChange(
                              item.id,
                              "discount",
                              parseFloat(e.target.value) || 0,
                            )
                          }
                          size="small"
                          inputProps={{ step: "0.01" }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        ${item.amount.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteRow(item.id)}
                          color="error"
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Box sx={{ textAlign: "right", mt: 2 }}>
              <Typography variant="body2" sx={{ color: "#666" }}>
                Subtotal: ${formData.subtotal.toFixed(2)}
              </Typography>
            </Box>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Invoice Totals
            </Typography>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 3,
              }}
            >
              <Box></Box>
              <Box sx={{ textAlign: "right" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1.5,
                  }}
                >
                  <Typography>Sub Total</Typography>
                  <Typography>${formData.subtotal.toFixed(2)}</Typography>
                </Box>

                <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
                  <TextField
                    type="number"
                    label="Tax"
                    value={taxRate}
                    onChange={(e) => {
                      setTaxRate(parseFloat(e.target.value) || 0);
                      calculateTotals(formData.lineItems);
                    }}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">%</InputAdornment>
                      ),
                    }}
                    size="small"
                    sx={{ width: 120 }}
                    inputProps={{ step: "0.01" }}
                  />
                  <TextField
                    disabled
                    value={formData.tax.toFixed(2)}
                    size="small"
                    sx={{ width: 120 }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">$</InputAdornment>
                      ),
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    borderTop: "2px solid #000",
                    pt: 1.5,
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography sx={{ fontWeight: 600, fontSize: "1.25rem" }}>
                    Invoice Amount
                  </Typography>
                  <Typography sx={{ fontWeight: 600, fontSize: "1.25rem" }}>
                    ${formData.total.toFixed(2)}
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Paper>
        </Container>
      </Box>
    </>
  );
}
