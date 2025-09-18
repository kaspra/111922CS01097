import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Paper,
  Chip,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Alert,
  Button,
} from "@mui/material";
import { ContentCopy } from "@mui/icons-material";
import Link from "next/link";
import { ShortenedURL } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  selectedUrl: ShortenedURL | null;
  isExpired: (date: Date) => boolean;
  copyToClipboard: (shortCode: string) => void;
}

const UrlDetailsDialog: React.FC<Props> = ({
  open,
  onClose,
  selectedUrl,
  isExpired,
  copyToClipboard,
}) => {
  if (!selectedUrl) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Typography variant="h5">
          URL Details: {selectedUrl.shortCode}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                Basic Information
              </Typography>

              <Grid container spacing={2}>
                <Grid>
                  <Typography variant="body2" color="text.secondary">
                    Short URL:
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">
                    localhost:3000/{selectedUrl.shortCode}
                  </Typography>
                </Grid>

                <Grid>
                  <Typography variant="body2" color="text.secondary">
                    Original URL:
                  </Typography>
                  <Typography variant="body1" sx={{ wordBreak: "break-all" }}>
                    {selectedUrl.originalUrl}
                  </Typography>
                </Grid>

                <Grid>
                  <Typography variant="body2" color="text.secondary">
                    Created:
                  </Typography>
                  <Typography variant="body1">
                    {selectedUrl.createdAt.toLocaleString()}
                  </Typography>
                </Grid>

                <Grid>
                  <Typography variant="body2" color="text.secondary">
                    Expires:
                  </Typography>
                  <Typography
                    variant="body1"
                    color={
                      isExpired(selectedUrl.expiryDate) ? "error" : "success"
                    }
                  >
                    {selectedUrl.expiryDate.toLocaleString()}
                  </Typography>
                </Grid>

                <Grid>
                  <Typography variant="body2" color="text.secondary">
                    Total Clicks:
                  </Typography>
                  <Typography variant="h5" color="primary">
                    {selectedUrl.clickCount}
                  </Typography>
                </Grid>

                <Grid>
                  <Typography variant="body2" color="text.secondary">
                    Validity Period:
                  </Typography>
                  <Typography variant="body1">
                    {selectedUrl.validityPeriod} minutes
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom color="primary">
                Click Analytics
              </Typography>

              {!selectedUrl.clicks || selectedUrl.clicks.length === 0 ? (
                <Alert severity="info">
                  No clicks recorded yet for this URL.
                </Alert>
              ) : (
                <Box>
                  <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid>
                      <Paper sx={{ p: 2, textAlign: "center" }}>
                        <Typography variant="h4" color="primary">
                          {selectedUrl.clicks.length}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Total Clicks
                        </Typography>
                      </Paper>
                    </Grid>

                    <Grid>
                      <Paper sx={{ p: 2, textAlign: "center" }}>
                        <Typography variant="h4" color="success.main">
                          {
                            new Set(
                              selectedUrl.clicks.map((c) => c.sourceReferrer)
                            ).size
                          }
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Unique Sources
                        </Typography>
                      </Paper>
                    </Grid>

                    <Grid>
                      <Paper sx={{ p: 2, textAlign: "center" }}>
                        <Typography variant="h4" color="info.main">
                          {
                            new Set(selectedUrl.clicks.map((c) => c.location))
                              .size
                          }
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Unique Locations
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>

                  <Typography variant="h6" gutterBottom>
                    Recent Clicks
                  </Typography>

                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>
                          <strong>Timestamp</strong>
                        </TableCell>
                        <TableCell>
                          <strong>Source</strong>
                        </TableCell>
                        <TableCell>
                          <strong>Location</strong>
                        </TableCell>
                        <TableCell>
                          <strong>Browser</strong>
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedUrl.clicks.slice(0, 10).map((click) => (
                        <TableRow key={click.id}>
                          <TableCell>
                            <Typography variant="body2">
                              {click.timestamp.toLocaleString()}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={click.sourceReferrer}
                              size="small"
                              color={
                                click.sourceReferrer === "Direct"
                                  ? "default"
                                  : "primary"
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {click.location}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {click.userAgent}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  {selectedUrl.clicks.length > 10 && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 1 }}
                    >
                      Showing 10 most recent clicks out of{" "}
                      {selectedUrl.clicks.length} total
                    </Typography>
                  )}
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={() => copyToClipboard(selectedUrl.shortCode)}
          startIcon={<ContentCopy />}
        >
          Copy URL
        </Button>
        {selectedUrl.originalUrl && (
          <Link href={selectedUrl.originalUrl} target="_blank">
            Open Original
          </Link>
        )}
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default UrlDetailsDialog;
