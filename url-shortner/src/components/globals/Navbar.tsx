import React from "react";
import { AppBar, Toolbar, Typography, Container, Box } from "@mui/material";
import Link from "next/link";

const Navbar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
            URL Shortener
          </Link>
        </Typography>
        <Link
          href="/statistics"
          style={{
            color: "inherit",
            textDecoration: "none",
            marginLeft: "20px",
          }}
        >
          Statistics
        </Link>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
