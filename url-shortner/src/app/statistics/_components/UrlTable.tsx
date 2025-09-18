import React from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography, Chip, Tooltip, IconButton, Alert
} from "@mui/material";
import { Visibility, ContentCopy, Launch } from "@mui/icons-material";
import { ShortenedURL } from "@/lib/types";

interface Props {
  filteredUrls: ShortenedURL[];
  showDetails: (url: ShortenedURL) => void;
  copyToClipboard: (shortCode: string) => void;
  isExpired: (date: Date) => boolean;
}

const UrlTable: React.FC<Props> = ({ filteredUrls, showDetails, copyToClipboard, isExpired }) => {
  return filteredUrls.length === 0 ? (
    <Alert severity="info" sx={{ mt: 2 }}>
      No URLs found matching your criteria.
    </Alert>
  ) : (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Short Code</strong></TableCell>
            <TableCell><strong>Original URL</strong></TableCell>
            <TableCell align="center"><strong>Clicks</strong></TableCell>
            <TableCell align="center"><strong>Created</strong></TableCell>
            <TableCell align="center"><strong>Status</strong></TableCell>
            <TableCell align="center"><strong>Actions</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredUrls.map((url) => (
            <TableRow key={url.id}>
              <TableCell>
                <Typography variant="body2" color="primary" fontWeight="bold">
                  {url.shortCode}
                </Typography>
                {url.customShortCode && (
                  <Chip label="Custom" size="small" color="secondary" sx={{ mt: 0.5 }} />
                )}
              </TableCell>
              <TableCell>
                <Typography variant="body2" sx={{ maxWidth: 200 }} noWrap>
                  {url.originalUrl}
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Chip
                  label={url.clickCount}
                  color={url.clickCount > 0 ? "success" : "default"}
                  size="small"
                />
              </TableCell>
              <TableCell align="center">
                <Typography variant="body2">{url.createdAt.toLocaleDateString()}</Typography>
              </TableCell>
              <TableCell align="center">
                <Chip
                  label={isExpired(url.expiryDate) ? "Expired" : "Active"}
                  color={isExpired(url.expiryDate) ? "error" : "success"}
                  size="small"
                />
              </TableCell>
              <TableCell align="center">
                <Tooltip title="View Details">
                  <IconButton onClick={() => showDetails(url)} size="small">
                    <Visibility />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Copy Short URL">
                  <IconButton onClick={() => copyToClipboard(url.shortCode)} size="small">
                    <ContentCopy />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Open Original URL">
                  <IconButton href={url.originalUrl} target="_blank" size="small">
                    <Launch />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default UrlTable;
