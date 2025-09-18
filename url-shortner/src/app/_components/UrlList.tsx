'use client';
import React from 'react';
import {
  Card, CardContent, Typography, List, ListItem, Divider,
  Box, Chip, Tooltip, IconButton
} from '@mui/material';
import { ContentCopy, Launch, Analytics, Delete } from '@mui/icons-material';
import { ShortenedURL } from '@/lib/types';

interface UrlListProps {
  urls: ShortenedURL[];
  onDelete: (u: ShortenedURL) => void;
}

const isExpired = (d: Date) => new Date() > d;

export default function UrlList({ urls, onDelete }: UrlListProps) {
  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(`${process.env.API}/${code}`);
  };

  if (!urls.length) return null;

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>Your Shortened URLs</Typography>
        <List>
          {urls.map((url, i) => (
            <div key={url.id}>
              <ListItem sx={{ display: 'block', py: 2, bgcolor: isExpired(url.expiryDate) ? 'rgba(255,0,0,0.05)' : 'transparent' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="h6" color="primary">
                    {process.env.API}/{url.shortCode}
                  </Typography>
                  <Box>
                    <Tooltip title="Copy"><IconButton onClick={() => copyToClipboard(url.shortCode)}><ContentCopy/></IconButton></Tooltip>
                    <Tooltip title="Open"><IconButton href={url.originalUrl} target="_blank"><Launch/></IconButton></Tooltip>
                    <Tooltip title="Analytics"><IconButton><Analytics/></IconButton></Tooltip>
                    <Tooltip title="Delete"><IconButton color="error" onClick={() => onDelete(url)}><Delete/></IconButton></Tooltip>
                  </Box>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Original: {url.originalUrl}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  <Chip label={`Clicks: ${url.clickCount}`} size="small" color="info" />
                  <Chip label={`Created: ${url.createdAt.toLocaleDateString()}`} size="small" variant="outlined" />
                  <Chip
                    label={`Expires: ${url.expiryDate.toLocaleDateString()}`}
                    size="small"
                    color={isExpired(url.expiryDate) ? 'error' : 'success'}
                    variant="outlined"
                  />
                  {url.customShortCode && <Chip label="Custom Code" size="small" color="secondary" variant="outlined" />}
                </Box>
              </ListItem>
              {i < urls.length - 1 && <Divider />}
            </div>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
