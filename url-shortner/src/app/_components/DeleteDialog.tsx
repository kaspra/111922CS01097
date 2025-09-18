'use client';
import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import { ShortenedURL } from '@/lib/types';

interface DeleteDialogProps {
  open: boolean;
  url: ShortenedURL | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteDialog({ open, url, onCancel, onConfirm }: DeleteDialogProps) {
  return (
    <Dialog open={open} onClose={onCancel}>
      <DialogTitle>Confirm Delete</DialogTitle>
      <DialogContent>
        <Typography>Are you sure you want to delete the short URL for "{url?.originalUrl}"?</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Cancel</Button>
        <Button color="error" variant="contained" onClick={onConfirm}>Delete</Button>
      </DialogActions>
    </Dialog>
  );
}
