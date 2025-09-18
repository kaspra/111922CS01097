import React from "react";
import { Grid, TextField, InputAdornment, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { Search, FilterList } from "@mui/icons-material";

interface Props {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  filterStatus: "all" | "active" | "expired";
  setFilterStatus: (val: "all" | "active" | "expired") => void;
}

const FilterBar: React.FC<Props> = ({ searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  return (
    <Grid container spacing={2} alignItems="center">
      <Grid>
        <TextField
          fullWidth
          placeholder="Search by URL or short code..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Grid>

      <Grid>
        <FormControl fullWidth>
          <InputLabel>Filter by Status</InputLabel>
          <Select
            value={filterStatus}
            label="Filter by Status"
            onChange={(e) => setFilterStatus(e.target.value as any)}
            startAdornment={<FilterList sx={{ mr: 1 }} />}
          >
            <MenuItem value="all">All URLs</MenuItem>
            <MenuItem value="active">Active Only</MenuItem>
            <MenuItem value="expired">Expired Only</MenuItem>
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  );
};

export default FilterBar;
