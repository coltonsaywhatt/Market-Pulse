"use client";

import { Area, AreaChart, Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { HistoricalPoint, Quote } from "@/lib/market/types";

export function StockChart({ data, height = 320, compare = [] }: { data: HistoricalPoint[]; height?: number; compare?: { quote: Quote; data: HistoricalPoint[] }[] }) {
  const rows = data.map((point, index) => ({
    ...point,
    label: new Date(point.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    ...Object.fromEntries(compare.map((item) => [item.quote.symbol, item.data[index]?.price])),
  }));

  return (
    <div className="h-full w-full" style={{ minHeight: height }}>
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={rows} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(148,163,184,.16)" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "#94a3b8", fontSize: 12 }} tickLine={false} axisLine={false} minTickGap={28} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} tickLine={false} axisLine={false} domain={["dataMin - 5", "dataMax + 5"]} />
          <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8 }} />
          <Legend />
          <Bar dataKey="volume" yAxisId="volume" fill="rgba(148,163,184,.18)" barSize={6} />
          <YAxis yAxisId="volume" hide domain={[0, "dataMax * 5"]} />
          <Area type="monotone" dataKey="price" stroke="#2dd4bf" strokeWidth={3} fill="url(#priceFill)" name="Price" />
          <Line type="monotone" dataKey="movingAverage" stroke="#f8fafc" strokeDasharray="5 5" dot={false} name="Moving average" />
          {compare.map((item, index) => (
            <Line key={item.quote.symbol} type="monotone" dataKey={item.quote.symbol} stroke={["#60a5fa", "#f59e0b", "#f472b6"][index]} strokeWidth={2} dot={false} />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MiniSparkline({ data, positive }: { data: HistoricalPoint[]; positive: boolean }) {
  return (
    <ResponsiveContainer width="100%" height={42}>
      <AreaChart data={data}>
        <Area type="monotone" dataKey="price" stroke={positive ? "#2dd4bf" : "#fb7185"} fill={positive ? "rgba(45,212,191,.16)" : "rgba(251,113,133,.16)"} strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
