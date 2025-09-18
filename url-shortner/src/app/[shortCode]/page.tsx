'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Alert,
  Button,
  LinearProgress,
  Chip,
  CircularProgress,
} from '@mui/material';
import { Launch, Error as ErrorIcon } from '@mui/icons-material';
import { findUrlByCode, incrementClickCount } from '@/lib/urlStorage';

export default function RedirectPage() {
  const params = useParams();
  const router = useRouter();
  const [url, setUrl] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [countdown, setCountdown] = useState(5);

  const shortCode = params.shortCode as string;

  useEffect(() => {
    // Find the URL in localStorage
    const foundUrl = findUrlByCode(shortCode);
    
    if (!foundUrl) {
      setError('Short URL not found');
      setLoading(false);
      return;
    }

    // Check if URL is expired
    const expiryDate = new Date(foundUrl.expiryDate);
    if (new Date() > expiryDate) {
      setError('This link has expired');
      setUrl(foundUrl);
      setLoading(false);
      return;
    }

    setUrl(foundUrl);
    setLoading(false);

    // Start the countdown
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Increment click count and redirect
          incrementClickCount(foundUrl.id);
          window.location.href = foundUrl.originalUrl;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [shortCode]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>Loading URL...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <ErrorIcon color="error" sx={{ fontSize: 40, mr: 2 }} />
              <Typography variant="h5" color="error">
                {error}
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ mb: 3 }}>
              The requested short URL <strong>{shortCode}</strong> could not be found or has expired.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => router.push('/')}
            >
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </Box>
    );
  }

  if (!url) {
    return null;
  }

  const expiryDate = new Date(url.expiryDate);
  const isExpired = new Date() > expiryDate;

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Redirecting to:
          </Typography>
          <Typography variant="body1" sx={{ 
            wordBreak: 'break-all', 
            mb: 3, 
            p: 2, 
            bgcolor: 'action.hover',
            borderRadius: 1
          }}>
            {url.originalUrl}
          </Typography>
          
          {isExpired ? (
            <Alert severity="error" sx={{ mb: 3 }}>
              This link has expired and is no longer valid.
            </Alert>
          ) : (
            <Alert severity="info" sx={{ mb: 3 }}>
              You will be redirected in {countdown} seconds...
            </Alert>
          )}
          
          <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<Launch />}
              href={url.originalUrl}
              target="_blank"
              disabled={isExpired}
              onClick={() => incrementClickCount(url.id)}
            >
              {isExpired ? 'Link Expired' : 'Go Now'}
            </Button>
            <Button
              variant="outlined"
              color="primary"
              onClick={() => router.push('/')}
            >
              Back to Home
            </Button>
          </Box>
          
          <Box sx={{ mt: 4, pt: 3, borderTop: 1, borderColor: 'divider' }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              URL Information
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 1, mb: 1 }}>
              <Typography variant="body2" color="text.secondary">Short URL:</Typography>
              <Typography variant="body2">
                {typeof window !== 'undefined' && `${window.location.origin}/${url.shortCode}`}
              </Typography>
              
              <Typography variant="body2" color="text.secondary">Clicks:</Typography>
              <Typography variant="body2">{url.clickCount}</Typography>
              
              <Typography variant="body2" color="text.secondary">Created:</Typography>
              <Typography variant="body2">
                {new Date(url.createdAt).toLocaleString()}
              </Typography>
              
              <Typography variant="body2" color="text.secondary">Expires:</Typography>
              <Typography variant="body2" color={isExpired ? 'error' : 'inherit'}>
                {expiryDate.toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}