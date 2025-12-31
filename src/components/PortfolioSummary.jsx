import { Card, CardContent, Typography, Stack, Chip } from "@mui/material";

export default function PortfolioSummary({ value, performance, cash }) {
  const totalValue = value?.total_value ?? value?.value ?? null;
  const perfPct = performance?.ytd_return_pct ?? performance?.ytd ?? performance?.percent ?? null;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Stack direction="row" spacing={4} alignItems="flex-end" justifyContent="space-between">
          <div>
            <Typography variant="overline">Total</Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {totalValue !== null ? Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(totalValue) : "—"}
            </Typography>
            {perfPct !== null && (
              <Typography variant="body2" color={perfPct >= 0 ? "success.main" : "error.main"}>
                {perfPct >= 0 ? "▲" : "▼"} {perc(perfPct)} Hoy
              </Typography>
            )}
          </div>
          {cash !== undefined && (
            <div>
              <Typography variant="overline">Poder de compra</Typography>
              <Typography variant="h6">
                {cash !== null ? Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cash) : "—"}
              </Typography>
            </div>
          )}
          {perfPct !== null && (
            <Chip label={perfPct >= 0 ? "Ganancia" : "Pérdida"} color={perfPct >= 0 ? "success" : "error"} />
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

function perc(v) {
  const n = typeof v === 'number' ? v : parseFloat(v);
  if (Number.isNaN(n)) return String(v);
  return `${n.toFixed(2)}%`;
}