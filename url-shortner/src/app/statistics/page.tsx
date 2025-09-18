"use client";

import React, { useState, useEffect } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { ShortenedURL } from "@/lib/types";
import SummaryCards from "./_components/SummaryCards";
import FilterBar from "./_components/FilterBar";
import UrlTable from "./_components/UrlTable";
import UrlDetailsDialog from "./_components/UrlDetailsDialog";

const StatisticsPage: React.FC = () => {
  const [urls, setUrls] = useState<ShortenedURL[]>([]);
  const [filteredUrls, setFilteredUrls] = useState<ShortenedURL[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] =
    useState<"all" | "active" | "expired">("all");
  const [selectedUrl, setSelectedUrl] = useState<ShortenedURL | null>(null);
  const [detailsDialog, setDetailsDialog] = useState(false);

  /** ---- MOCK DATA ---- */
  const mockUrl: ShortenedURL = {
    id: "1",
    shortCode: "abc123",
    originalUrl: "https://example.com/interesting-article",
    createdAt: new Date("2025-09-01T10:00:00Z"),
    expiryDate: new Date("2025-10-01T10:00:00Z"),
    validityPeriod: 43200,
    clickCount: 12,
    clicks: [
      {
        id: "c1",
        timestamp: new Date("2025-09-10T08:45:00Z"),
        sourceReferrer: "Google",
        location: "New York, USA",
        userAgent: "Chrome 129 / macOS",
      },
      {
        id: "c2",
        timestamp: new Date("2025-09-11T14:12:00Z"),
        sourceReferrer: "Twitter",
        location: "Berlin, Germany",
        userAgent: "Firefox 128 / Windows",
      },
      {
        id: "c3",
        timestamp: new Date("2025-09-12T17:40:00Z"),
        sourceReferrer: "Direct",
        location: "Chennai, India",
        userAgent: "Edge 126 / Windows",
      },
      {
        id: "c4",
        timestamp: new Date("2025-09-13T09:25:00Z"),
        sourceReferrer: "LinkedIn",
        location: "London, UK",
        userAgent: "Safari 17 / iOS",
      },
    ],
  };

  /** Load mock data on mount */
  useEffect(() => {
    setUrls([mockUrl]);
  }, []);

  /** Filter whenever inputs change */
  useEffect(() => {
    let filtered = urls;
    if (searchTerm) {
      filtered = filtered.filter(
        (u) =>
          u.originalUrl.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.shortCode.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterStatus !== "all") {
      const now = new Date();
      filtered = filtered.filter((u) =>
        filterStatus === "expired"
          ? now > u.expiryDate
          : now <= u.expiryDate
      );
    }
    setFilteredUrls(filtered);
  }, [urls, searchTerm, filterStatus]);

  const isExpired = (date: Date) => new Date() > date;
  const copyToClipboard = (code: string) =>
    navigator.clipboard.writeText(`http://localhost:3000/${code}`);
  const showDetails = (url: ShortenedURL) => {
    setSelectedUrl(url);
    setDetailsDialog(true);
  };
  const getTotalClicks = () => urls.reduce((t, u) => t + u.clickCount, 0);
  const getActiveUrls = () => urls.filter((u) => !isExpired(u.expiryDate)).length;

  return (
    <Box>
      <Typography variant="h3" align="center" color="primary" gutterBottom>
        URL Statistics
      </Typography>
      <Typography
        variant="subtitle1"
        align="center"
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        Analytics and insights for your shortened URLs
      </Typography>

      <SummaryCards
        urls={urls}
        getTotalClicks={getTotalClicks}
        getActiveUrls={getActiveUrls}
      />

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <FilterBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
          />
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            URL Analytics ({filteredUrls.length} results)
          </Typography>
          <UrlTable
            filteredUrls={filteredUrls}
            showDetails={showDetails}
            copyToClipboard={copyToClipboard}
            isExpired={isExpired}
          />
        </CardContent>
      </Card>

      <UrlDetailsDialog
        open={detailsDialog}
        onClose={() => setDetailsDialog(false)}
        selectedUrl={selectedUrl}
        isExpired={isExpired}
        copyToClipboard={copyToClipboard}
      />
    </Box>
  );
};

export default StatisticsPage;
