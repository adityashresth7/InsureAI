import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1565C0", // Corporate blue
    },
    secondary: {
      main: "#ff9800", // Accent orange
    },
    background: {
      default: "#f4f6f8", // Light gray dashboard bg
    },
  },
  typography: {
    fontFamily: "Poppins, sans-serif",
  },
});

export default theme;
