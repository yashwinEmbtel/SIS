"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#5c0a0a",
      light: "#9b1c1c",
      dark: "#420606",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#2f2a27",
      contrastText: "#ffffff",
    },
    success: {
      main: "#1fa855",
      contrastText: "#ffffff",
    },
    text: {
      primary: "#2a2522",
      secondary: "#6b625c",
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
    },
    divider: "#e7ddd0",
  },
  typography: {
    fontFamily: '"Poppins", system-ui, sans-serif',
    h1: { fontWeight: 600, letterSpacing: "-0.02em" },
    h2: { fontWeight: 600, letterSpacing: "-0.01em" },
    h3: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
