import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts'

/* ─── Colour palettes ─────────────────────────────────────── */
const BAR_COLORS = [
  '#6366f1',
  '#06b6d4',
  '#10b981',
  '#8b5cf6',
  '#f59e0b',
  '#ef4444',
]

const PIE_COLORS = [
  '#ef4444',
  '#f97316',
  '#f59e0b',
  '#3b82f6',
  '#6366f1',
  '#10b981',
]

/* ─── Custom tooltip ──────────────────────────────────────── */
const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <p className="label">{label}</p>
      <p>Importance: {(payload[0].value * 100).toFixed(1)}%</p>
    </div>
  )
}

const CustomPieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip">
      <p className="label">{payload[0].name}</p>
      <p>Students: {payload[0].value.toLocaleString()}</p>
    </div>
  )
}

/* ─── Feature Importance Bar Chart ───────────────────────── */
export const ImportanceChart = ({ data }) => {
  if (!data) return null

  const chartData = data.labels.map((label, i) => ({
    name: label,
    value: data.values[i],
  }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fill: '#9ca3af', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#9ca3af', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
        />
        <Tooltip content={<CustomBarTooltip />} />
        <Bar dataKey="value" radius={[6, 6, 0, 0]}>
          {chartData.map((_, i) => (
            <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

/* ─── Grade Distribution Donut Chart ─────────────────────── */
export const DistributionChart = ({ data }) => {
  if (!data) return null

  const chartData = data.labels.map((label, i) => ({
    name: label,
    value: data.counts[i],
  }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius="50%"
          outerRadius="75%"
          paddingAngle={3}
          dataKey="value"
        >
          {chartData.map((_, i) => (
            <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomPieTooltip />} />
        <Legend
          iconType="circle"
          iconSize={10}
          formatter={(val) => (
            <span style={{ color: '#9ca3af', fontSize: '0.8rem' }}>{val}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
