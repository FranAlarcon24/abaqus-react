import { Card, CardContent, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function PositionsList({ positions = [] }) {
  const items = Array.isArray(positions) ? positions : positions?.items || [];
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 1 }}>Posiciones</Typography>
        <List>
          {items.length === 0 && (
            <ListItem>
              <ListItemText primary="Sin posiciones" />
            </ListItem>
          )}
          {items.map((p, idx) => {
            const name = p?.name || p?.asset_name || p?.symbol || "—";
            const symbol = p?.symbol || p?.ticker || "";
            const portfolio = p?.portfolio || "";
            const qty = p?.quantity ?? p?.qty ?? null;
            const value = p?.market_value ?? p?.value ?? null;
            const secondary = [portfolio, symbol && `(${symbol})`, qty !== null && `Qty: ${qty}`]
              .filter(Boolean)
              .join("  •  ");
            const valueText = value !== null
              ? Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value)
              : "";
            return (
              <ListItem key={idx} divider sx={{ py: 1 }}>
                <ListItemText
                  primary={<Typography variant="body1" sx={{ fontWeight: 600 }}>{name}</Typography>}
                  secondary={secondary}
                />
                <Typography variant="body1" sx={{ fontWeight: 600 }}>{valueText}</Typography>
              </ListItem>
            );
          })}
        </List>
      </CardContent>
    </Card>
  );
}