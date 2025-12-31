import { Card, CardContent, Stack, Typography, Tabs, Tab } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

// Accepts performance object; attempts to normalize into [{date, value}]
export default function PortfolioChart({ performance }) {
	const [period, setPeriod] = useState("YTD");

	const points = useMemo(() => {
		const p = performance || {};
		// Try common shapes
		const arr = p.points || p.series || p.history || p.data || p;
		const list = Array.isArray(arr) ? arr : (Array.isArray(arr?.items) ? arr.items : []);
		return list.map((it) => {
			const date = it.date || it.timestamp || it.t || it.x;
			const value = it.value || it.nav || it.y || it.balance || it.total_value;
			return { date, value };
		}).filter((d) => d.value != null);
	}, [performance]);

	// Fallback demo if API doesn't return a series
	const data = points.length > 0 ? points : demoSeries();

	return (
		<Card sx={{ mb: 2 }}>
			<CardContent>
				<Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
					<Typography variant="subtitle2">USD</Typography>
					<Tabs value={period} onChange={(_, v) => setPeriod(v)} variant="scrollable" scrollButtons={false}>
						{['1D','1W','1M','1Y','5Y','YTD'].map((label) => (
							<Tab key={label} label={label} value={label} />
						))}
					</Tabs>
				</Stack>
				<div style={{ width: '100%', height: 220 }}>
					<ResponsiveContainer>
						<LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
							<XAxis dataKey="date" hide />
							<YAxis hide />
							<Tooltip contentStyle={{ background: '#1b1b1b', border: 'none' }} formatter={(v) => formatCurrency(v)} />
							<Line type="monotone" dataKey="value" stroke="#e0e0c0" strokeWidth={2} dot={false} />
						</LineChart>
					</ResponsiveContainer>
				</div>
			</CardContent>
		</Card>
	);
}

function formatCurrency(val) {
	try { return Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val); } catch { return val; }
}

function demoSeries() {
	// Lightweight placeholder so the UI looks right before data
	const base = 600;
	return Array.from({ length: 40 }, (_, i) => ({ date: `${i}`, value: base + Math.sin(i / 5) * 50 + i * 3 }));
}
