"use client";
import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import UrlForm from "./_components/UrlForm";
import UrlList from "./_components/UrlList";
import DeleteDialog from "./_components/DeleteDialog";
import { ShortenedURL } from "@/lib/types";
import { getAllUrls, saveUrl, deleteUrl } from '@/lib/urlStorage';

export default function URLShortenerPage() {
  const [urls, setUrls] = useState<ShortenedURL[]>([]);
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    url: ShortenedURL | null;
  }>({ open: false, url: null });

  useEffect(() => {
    const storedUrls = getAllUrls();
    setUrls(storedUrls);
  }, []);

  const addUrl = (u: ShortenedURL) => {
    saveUrl(u);
    setUrls((prev) => [u, ...prev]);
  };

  const handleDeleteRequest = (url: ShortenedURL) =>
    setDeleteDialog({ open: true, url });
  const confirmDelete = () => {
    deleteUrl(deleteDialog.url?.id);
    setUrls((prev) => prev.filter((u) => u.id !== deleteDialog.url?.id));
    setDeleteDialog({ open: false, url: null });
  };

  return (
    <Box>
      <Typography
        variant="h3"
        component="h1"
        gutterBottom
        align="center"
        color="primary"
      >
        URL Shortener
      </Typography>
      <Typography
        variant="subtitle1"
        align="center"
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        Shorten your URLs and track their performance
      </Typography>

      <UrlForm onAdd={addUrl} existingCodes={urls.map((u) => u.shortCode)} />
      <UrlList urls={urls} onDelete={handleDeleteRequest} />
      <DeleteDialog
        open={deleteDialog.open}
        url={deleteDialog.url}
        onCancel={() => setDeleteDialog({ open: false, url: null })}
        onConfirm={confirmDelete}
      />
    </Box>
  );
}
