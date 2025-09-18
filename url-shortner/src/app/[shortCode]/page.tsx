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
} from '@mui/material';
import {
  Launch,
  Error as ErrorIcon,
  Schedule,
} from '@mui/icons-material';

interface ShortenedURL {
  id: string;
  originalUrl: string;
  shortCode: string;
  customShortCode?: string;
  validityPeriod: number;
  createdAt: Date;
  expiryDate: Date;
  clickCount: number;
}

const RedirectPage: React.FC = () => {
  const params = useParams();
  const router = useRouter();
  const [url, setUrl] = useState<ShortenedURL | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [countdown, setCountdown] = useState(5);

  const shortCode = params.shortCode as string;

  // Mock database lookup - In real app, this would be an API call
  const mockUrls: ShortenedURL[] = [
    {
      id: '1',
      originalUrl: 'https://www.google.com',
      shortCode: 'abc123',
      validityPeriod: 60,
      createdAt: new Date(Date.now() - 86400000),
      expiryDate: new Date(Date.now() + 86400000),
      clickCount: 45,
    },
    {
      id: '2',
      originalUrl: 'https://github.com/kaspra',
      shortCode: 'gh-proj',
      customShortCode: 'gh-proj',
      validityPeriod: 120,
      createdAt: new Date(Date.now() - 172800000),
      expiryDate: new Date(Date.now() + 172800000),
      clickCount: 23,
    },
    {
      id: '3',
      originalUrl: 'https://stackoverflow.com/questions/12345',
      shortCode: 'so-ans',
      validityPeriod: 30,
      createdAt: new Date(Date.now() - 259200000),
      expiryDate: new Date(Date.now() - 86400000),
      clickCount: 12,
    },
    {
      id: '4',
      originalUrl: 'https://docs.materialui.com',
      shortCode: 'mui-doc',
      validityPeriod: 180,
      createdAt: new Date(Date.now() - 43200000),
      expiryDate: new Date(Date.now() + 604800000),
      clickCount: 67,
    },
  ];

  useEffect(() => {
    const findUrl = () => {
      const foundUrl = mockUrls.find(
        u => u.shortCode === shortCode || u.customShortCode === shortCode
      );

      if (!foundUrl) {
        setError('Short URL not found');
        setLoading(false);
        return;
      }

      const now = new Date();
      if (now > foundUrl.expiryDate) {
        setError('This short URL has expired');
        setUrl(foundUrl);
        setLoading(false);
        return;
      }

      setUrl(foundUrl);
      setLoading(false);
    };

    setTimeout(findUrl, 1000);
  }, [shortCode]);

  useEffect(() => {
    if (!url || error) return;

    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          recordClick(url);
          
          window.location.href = url.originalUrl;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [url, error]);

  const recordClick = (url: ShortenedURL) => {
    const clickData = {
      shortCode: url.shortCode,
      timestamp: new Date(),
      sourceReferrer: document.referrer || 'Direct',
      userAgent: navigator.userAgent,
      location: 'Mumbai, India', 
    };
    
    console.log('Recording click:', clickData);
  };

  const redirectNow = () => {
    if (url) {
      recordClick(url);
      window.location.href = url.originalUrl;
    }
  };

  const goHome = () => {
    router.push('/');
  };

  if (loading) {
    return (
      <Box display="flex" flexDirection="column" alignItems="center" mt={8}>
        <Typography variant="h4" gutterBottom>
          Looking up your URL...
        </Typography>
        <LinearProgress sx={{ width: '300px', mt: 2 }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" flexDirection="column" alignItems="center" mt={8}>
        <ErrorIcon color="error" sx={{ fontSize: 80, mb: 2 }} />
        
        <Typography variant="h4" color="error" gutterBottom>
          {error}
        </Typography>
        
        {url && (
          <Card sx={{ mt: 3, maxWidth: 600 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                URL Information
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Short Code:
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  {url.shortCode}
                </Typography>
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Original URL:
                </Typography>
                <Typography variant="body1" sx={{ wordBreak: 'break-all' }}>
                  {url.originalUrl}
                </Typography>
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Expired On:
                </Typography>
                <Typography variant="body1" color="error">
                  {url.expiryDate.toLocaleString()}
                </Typography>
              </Box>
              
              <Chip
                icon={<Schedule />}
                label={`Total Clicks: ${url.clickCount}`}
                color="info"
                variant="outlined"
              />
            </CardContent>
          </Card>
        )}
        
        <Button 
          variant="contained" 
          onClick={goHome}
          sx={{ mt: 3 }}
        >
          Go to Homepage
        </Button>
      </Box>
    );
  }

  return (
    <Box display="flex" flexDirection="column" alignItems="center" mt={8}>
      <Typography variant="h3" color="primary" gutterBottom>
        Redirecting...
      </Typography>
      
      <Card sx={{ mt: 3, maxWidth: 600, width: '100%' }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            You will be redirected to:
          </Typography>
          
          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body1" sx={{ wordBreak: 'break-all' }}>
              {url?.originalUrl}
            </Typography>
          </Alert>
          
          <Box textAlign="center">
            <Typography variant="h2" color="primary" gutterBottom>
              {countdown}
            </Typography>
            
            <Typography variant="body1" color="text.secondary" gutterBottom>
              seconds remaining
            </Typography>
            
            <Box sx={{ mt: 3 }}>
              <Button 
                variant="contained" 
                size="large"
                onClick={redirectNow}
                startIcon={<Launch />}
                sx={{ mr: 2 }}
              >
                Go Now
              </Button>
              
              <Button 
                variant="outlined" 
                onClick={goHome}
              >
                Cancel
              </Button>
            </Box>
          </Box>
          
          {url && (
            <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid #eee' }}>
              <Typography variant="body2" color="text.secondary">
                Short URL Info:
              </Typography>
              
              <Box display="flex" gap={1} mt={1} flexWrap="wrap">
                <Chip
                  label={`Created: ${url.createdAt.toLocaleDateString()}`}
                  size="small"
                  variant="outlined"
                />
                <Chip
                  label={`Clicks: ${url.clickCount}`}
                  size="small"
                  color="info"
                />
                <Chip
                  label={`Expires: ${url.expiryDate.toLocaleDateString()}`}
                  size="small"
                  color="success"
                />
                {url.customShortCode && (
                  <Chip
                    label="Custom Code"
                    size="small"
                    color="secondary"
                  />
                )}
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default RedirectPage;