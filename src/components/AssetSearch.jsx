import { useEffect, useMemo, useState } from "react";
import { TextField, Card, CardContent, List, ListItem, ListItemText, Typography } from "@mui/material";
import { searchAssets } from "../services/assetsService";

export default function AssetSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await searchAssets(debouncedQuery || "");
        const items = res?.data?.results || res?.data || [];
        setResults(Array.isArray(items) ? items : []);
      } catch (e) {
        setError(e?.message || "Error de búsqueda");
        setResults([]);
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [debouncedQuery]);

  return (
    <Card>
      <CardContent>
        <TextField
          fullWidth
          label="Buscar activos (nombre o símbolo)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          variant="outlined"
          sx={{ mb: 2 }}
        />
        {error && (
          <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>
        )}
        <List>
          {loading && <ListItem><ListItemText primary="Buscando…" /></ListItem>}
          {!loading && results.length === 0 && (
            <ListItem><ListItemText primary="Sin resultados" /></ListItem>
          )}
          {results.map((r, idx) => {
            const name = r?.name || r?.asset_name || "—";
            const symbol = r?.symbol || r?.ticker || "";
            const price = r?.price ?? r?.last_price ?? null;
            const change = r?.change ?? r?.change_pct ?? r?.percent_change ?? null;
            const priceText = price !== null
              ? Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price)
              : "";
            return (
              <ListItem key={idx} divider>
                <ListItemText
                  primary={`${name} ${symbol ? `(${symbol})` : ""}`}
                  secondary={priceText}
                />
                {change !== null && (
                  <Typography color={Number(change) >= 0 ? "success.main" : "error.main"}>
                    {Number(change) >= 0 ? "▲" : "▼"} {formatPerc(change)}
                  </Typography>
                )}
              </ListItem>
            );
          })}
        </List>
      </CardContent>
    </Card>
  );
}

function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function formatPerc(v) {
  const n = typeof v === 'number' ? v : parseFloat(v);
  if (Number.isNaN(n)) return String(v);
  return `${n.toFixed(2)}%`;
}