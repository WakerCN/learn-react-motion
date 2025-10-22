"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Link from "next/link";

export function AppHeader() {
  return (
    <AppBar position="sticky" color="primary" enableColorOnDark>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Learn React Motion
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button component={Link} href="/" color="inherit">首页</Button>
          <Button component={Link} href="/react-motion" color="inherit">React Motion</Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}


