import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { Link as LinkIcon, TrendingUp, Analytics, AccessTime } from "@mui/icons-material";
import { ShortenedURL } from "@/lib/types";

interface Props {
  urls: ShortenedURL[];
  getTotalClicks: () => number;
  getActiveUrls: () => number;
}

const SummaryCards: React.FC<Props> = ({ urls, getTotalClicks, getActiveUrls }) => {
  return (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid>
        <Card>
          <CardContent sx={{ textAlign: "center" }}>
            <LinkIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h4" color="primary">{urls.length}</Typography>
            <Typography variant="body2" color="text.secondary">Total URLs</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid>
        <Card>
          <CardContent sx={{ textAlign: "center" }}>
            <TrendingUp color="success" sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h4" color="success.main">{getTotalClicks()}</Typography>
            <Typography variant="body2" color="text.secondary">Total Clicks</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid>
        <Card>
          <CardContent sx={{ textAlign: "center" }}>
            <Analytics color="info" sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h4" color="info.main">{getActiveUrls()}</Typography>
            <Typography variant="body2" color="text.secondary">Active URLs</Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid>
        <Card>
          <CardContent sx={{ textAlign: "center" }}>
            <AccessTime color="warning" sx={{ fontSize: 40, mb: 1 }} />
            <Typography variant="h4" color="warning.main">
              {urls.length - getActiveUrls()}
            </Typography>
            <Typography variant="body2" color="text.secondary">Expired URLs</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default SummaryCards;
