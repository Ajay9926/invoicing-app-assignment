"use client";

import React, { useState, useEffect, Suspense } from "react";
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
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import Loader from "@/components/loader/page";
import ItemEditor from "@/components/itemEditor/Page";
import Navbar from "@/components/navbar/page";
import TypographyCommon from "@/components/common/typographyCommon/page";
import DarkButton from "@/components/common/darkButton/page";

export default function Items() {
  const [items, setItems] = useState([]);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/item/getlist`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
    );

    const data = await res.json();

    setItems(
      data.map((i) => ({
        id: i.itemID,
        name: i.itemName,
        description: i.description || "",
        saleRate: i.saleRate,
        discountPercent: i.discountPct,
        updatedOn: i.updatedOn,
      })),
    );
  };

  const filteredItems = items.filter(
    (i) =>
      i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleSaveItem = (item) => {
    setItems((prev) => {
      const index = prev.findIndex((i) => i.id === item.id);
      if (index >= 0) {
        prev[index] = item;
        return [...prev];
      }
      return [...prev, item];
    });
    setEditorOpen(false);
    setEditingItem(null);
  };

  const handleDelete = async (itemID) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/item/delete`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ itemID }),
    });

    setItems(items.filter((i) => i.id !== itemID));
  };

  return (
    <Suspense fallback={<Loader />}>
      <Navbar />

      <Box className="items-page">
        <Container maxWidth="xl">
          <Box className="items-header">
            <TypographyCommon variant="h5">Items</TypographyCommon>
            <TypographyCommon>
              Manage your product and service catalog.
            </TypographyCommon>
          </Box>

          <Box className="items-actions">
            <TextField
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="items-search"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />

            <Box className="items-buttons">
              <DarkButton
                text="Add New Item"
                startIcon={<AddIcon />}
                onClick={() => setEditorOpen(true)}
                className="login-btn"
              />
              <DarkButton text="Export" className="simple-btn" />
            </Box>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell className="table-head">Item Name</TableCell>
                  <TableCell className="table-head">Description</TableCell>
                  <TableCell className="table-head">Sale Rate</TableCell>
                  <TableCell className="table-head">Discount %</TableCell>
                  <TableCell className="table-head">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredItems.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      align="center"
                      className="items-no-data"
                    >
                      No Item found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredItems
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell>
                          {item.description.substring(0, 80)}...
                        </TableCell>
                        <TableCell>${item.saleRate.toFixed(2)}</TableCell>
                        <TableCell>
                          {item.discountPercent.toFixed(2)}%
                        </TableCell>
                        <TableCell>
                          <IconButton
                            onClick={() => {
                              setEditingItem(item);
                              setEditorOpen(true);
                            }}
                          >
                            <Edit />
                          </IconButton>

                          <IconButton onClick={() => handleDelete(item.id)}>
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                )}
              </TableBody>
            </Table>

            <TablePagination
              component="div"
              count={filteredItems.length}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={(e, p) => setPage(p)}
              onRowsPerPageChange={(e) =>
                setRowsPerPage(parseInt(e.target.value, 10))
              }
            />
          </TableContainer>
        </Container>

        <ItemEditor
          open={editorOpen}
          item={editingItem}
          onClose={() => setEditorOpen(false)}
          onSave={handleSaveItem}
        />
      </Box>
    </Suspense>
  );
}
