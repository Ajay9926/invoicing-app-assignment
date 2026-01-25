"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Box,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TablePagination,
  InputAdornment,
  Card,
  Grid,
} from "@mui/material";
import {
  Edit as EditIcon,
  Print as PrintIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import Navbar from "@/components/navbar/page";
import TypographyCommon from "@/components/common/typographyCommon/page";
import DarkButton from "@/components/common/darkButton/page";

const Loading = () => null;

export default function Invoices() {
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [invoices, setInvoices] = useState([]);
  const [metrics, setMetrics] = useState({ count: 0, total: 0 });
  const [loading, setLoading] = useState(true);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const company =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("company") || "{}")
      : {};

  const currency = company.currencySymbol || "₹";

  const from = "2025-01-01";
  const to = "2025-01-31";

  useEffect(() => {
    if (!token) {
      router.replace("/login");
      return;
    }

    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [listRes, metricsRes] = await Promise.all([
        fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/invoice/getlist?from=${from}&to=${to}`,
          { headers },
        ),
        fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/invoice/getmetrics?from=${from}&to=${to}`,
          { headers },
        ),
      ]);

      if (listRes.status === 401 || metricsRes.status === 401) {
        router.replace("/login");
        return;
      }

      const listData = await listRes.json();
      const metricsData = await metricsRes.json();

      setInvoices(listData || []);
      setMetrics(metricsData || { count: 0, total: 0 });
    } finally {
      setLoading(false);
    }
  };

  const filteredInvoices = invoices.filter(
    (i) =>
      i.invoiceNo?.toString().includes(searchTerm) ||
      i.customerName?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const paginatedInvoices = filteredInvoices.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  return (
    <Suspense fallback={<Loading />}>
      <Navbar />

      <Box className="invoice-page">
        <Container maxWidth="xl">
          <Box className="invoice-header">
            <TypographyCommon variant="h5">Invoices</TypographyCommon>

            <Box className="filter-buttons">
              {["Today", "Week", "Month", "Year", "Custom"].map((f) => (
                <DarkButton key={f} text={f} className="simple-btn" />
              ))}
            </Box>
          </Box>

          <Grid container spacing={2} className="kpi-grid">
            <Grid item xs={12} md={3}>
              <Card className="kpi-card">
                <TypographyCommon variant="h6">
                  {metrics.count}
                </TypographyCommon>
                <TypographyCommon># Invoices</TypographyCommon>
              </Card>
            </Grid>

            <Grid item xs={12} md={3}>
              <Card className="kpi-card">
                <TypographyCommon variant="h6">
                  {currency}{" "}
                  {metrics.total.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </TypographyCommon>
                <TypographyCommon>Total Amount</TypographyCommon>
              </Card>
            </Grid>
          </Grid>

          <Box className="search-bar">
            <TextField
              placeholder="Search Invoice No, Customer..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(0);
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />

            <Box className="action-buttons">
              <DarkButton
                text="Add New Invoice"
                startIcon={<AddIcon />}
                className="login-btn"
                onClick={() => router.push('/invoices/new')}
              />
              <DarkButton text="Export" className="simple-btn" />
            </Box>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  {[
                    "Invoice No",
                    "Date",
                    "Customer",
                    "Items",
                    "Sub Total",
                    "Tax Amt",
                    "Total",
                    "Actions",
                  ].map((h) => (
                    <TableCell key={h} className="table-head">
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {!loading && paginatedInvoices.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      <TypographyCommon>No invoices found</TypographyCommon>
                    </TableCell>
                  </TableRow>
                )}

                {paginatedInvoices.map((i) => (
                  <TableRow key={i.invoiceID} hover>
                    <TableCell>{i.invoiceNo}</TableCell>
                    <TableCell>{i.invoiceDate}</TableCell>
                    <TableCell>{i.customerName}</TableCell>
                    <TableCell>{i.itemsCount}</TableCell>
                    <TableCell>
                      {currency} {i.subTotal.toFixed(2)}
                    </TableCell>
                    <TableCell>{i.taxPercentage}%</TableCell>
                    <TableCell>
                      {currency} {i.taxAmount.toFixed(2)}
                    </TableCell>
                    <TableCell className="total">
                      {currency} {i.invoiceAmount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <IconButton
                        onClick={() =>
                          router.push(`/invoices/${i.invoiceID}/edit`)
                        }
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton>
                        <PrintIcon />
                      </IconButton>
                      <IconButton>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            <TablePagination
              rowsPerPageOptions={[10, 25, 50]}
              component="div"
              count={filteredInvoices.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={(e, p) => setPage(p)}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(+e.target.value);
                setPage(0);
              }}
            />
          </TableContainer>
        </Container>
      </Box>
    </Suspense>
  );
}
