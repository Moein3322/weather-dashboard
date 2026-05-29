"use client";
import { ForecastItem } from "@/types/weather";
import {AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";

export default function ForecastChart({ data }: { data: ForecastItem[] }) {
  const chartData = data.map((item) => ({
    day: new Date(item.dt * 1000).toLocaleDateString("en", { weekday: "short" }),
    max: Math.round(item.temp_max),
    min: Math.round(item.temp_min),
  }));

  return (
    <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white w-full max-w-2xl">
      <h3 className="text-lg font-semibold mb-4">5-Day Forecast</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="maxGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="minGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" />
          <YAxis stroke="rgba(255,255,255,0.5)" unit="°" />
          <Tooltip
            contentStyle={{ background: "rgba(0,0,0,0.6)", border: "none", borderRadius: 8 }}
            labelStyle={{ color: "#fff" }}
          />
          <Area type="monotone" dataKey="max" stroke="#f97316" fill="url(#maxGrad)" name="Max" unit="°C" />
          <Area type="monotone" dataKey="min" stroke="#38bdf8" fill="url(#minGrad)" name="Min" unit="°C" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
