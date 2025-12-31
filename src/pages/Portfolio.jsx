import { useEffect, useState } from "react";
import {
  getPortfolioValue,
  getPortfolioPerformance,
  getPositions,
  getCashBalance,
} from "../services/portfolioService";

import PortfolioSummary from "../components/PortfolioSummary";
import PositionsList from "../components/PositionsList";
import PortfolioChart from "../components/PortfolioChart";
import { Typography } from "@mui/material";

export default function Portfolio() {
  const [value, setValue] = useState(null);
  const [performance, setPerformance] = useState(null);
  const [positions, setPositions] = useState([]);
  const [cash, setCash] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setError("");
      try {
        const [v, p, pos, c] = await Promise.all([
          getPortfolioValue(),
          getPortfolioPerformance(),
          getPositions(),
          getCashBalance(),
        ]);
        setValue(v.data);
        setPerformance(p.data);
        setPositions(pos.data);
        setCash(c.data?.cash_balance ?? c.data?.balance ?? c.data ?? null);
      } catch (e) {
        setError(e?.message || "Error cargando portafolio");
      }
    };
    load();
  }, []);

  return (
    <>
      {error && <Typography color="error" sx={{ mb: 1 }}>{error}</Typography>}
      <PortfolioChart performance={performance} />
      <PortfolioSummary value={value} performance={performance} cash={cash} />
      <PositionsList positions={positions} />
    </>
  );
}