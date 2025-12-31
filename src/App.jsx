import { useMemo, useState } from "react";
import { AppBar, Box, Button, Container, Tab, Tabs, TextField, Toolbar, Typography, CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import useAuth from "./hooks/useAuth";
import Portfolio from "./pages/Portfolio.jsx";
import Search from "./pages/Search.jsx";

function App() {
  const { token, setToken, clearToken } = useAuth();
  const [tab, setTab] = useState(0);

  const theme = useMemo(() => createTheme({
    palette: {
      mode: "dark",
      background: {
        default: "#121212",
        paper: "#1b1b1b",
      },
      primary: { main: "#e0e0e0" },
      success: { main: "#4caf50" },
      error: { main: "#ef5350" },
    },
    typography: {
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    },
    components: {
      MuiCard: { styleOverrides: { root: { borderRadius: 12 } } },
    },
  }), []);

  if (!token) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="sm" sx={{ mt: 6 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>Ingresa tu token de API</Typography>
          <TextField
            fullWidth
            label="Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />
          <Typography variant="body2" sx={{ mt: 2 }}>
            El token se guarda en localStorage y se usa en el header Authorization.
          </Typography>
        </Container>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box>
        <AppBar position="static" color="transparent" enableColorOnDark>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>Patrimonio</Typography>
            <Button color="inherit" onClick={clearToken}>Salir</Button>
          </Toolbar>
          <Tabs value={tab} onChange={(_, v) => setTab(v)} centered textColor="inherit" indicatorColor="primary">
            <Tab label="Portafolio" />
            <Tab label="Buscar" />
          </Tabs>
        </AppBar>
        <Container sx={{ mt: 2 }}>
          {tab === 0 && <Portfolio />}
          {tab === 1 && <Search />}
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App
