"use client"

import { Bar, BarChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend, Cell } from "recharts"

interface AllocationPieChartProps {
  data: {
    mutualFunds: number
    sips: number
    fds: number
  }
}

const pieChartData = (data: AllocationPieChartProps['data']) => [
    { name: 'Mutual Funds', value: data.mutualFunds, fill: 'hsl(var(--chart-1))' },
    { name: 'SIPs', value: data.sips, fill: 'hsl(var(--chart-2))' },
    { name: 'FDs', value: data.fds, fill: 'hsl(var(--chart-3))' },
]

export function AllocationPieChart({ data }: AllocationPieChartProps) {
  const chartData = pieChartData(data);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip
          cursor={{ fill: "hsl(var(--background))" }}
          contentStyle={{
            background: "hsl(var(--background))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
        />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}


interface ForecastBarChartProps {
    data: {
      fifthPercentile: number;
      fiftiethPercentile: number;
      ninetyFifthPercentile: number;
    }
}

export function ForecastBarChart({ data }: ForecastBarChartProps) {
    const chartData = [
        { name: '5th Percentile', value: data.fifthPercentile, fill: 'hsl(var(--chart-3))' },
        { name: '50th Percentile', value: data.fiftiethPercentile, fill: 'hsl(var(--chart-1))' },
        { name: '95th Percentile', value: data.ninetyFifthPercentile, fill: 'hsl(var(--chart-2))' },
    ];
  return (
    <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <XAxis type="number" tickFormatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
            <YAxis type="category" dataKey="name" width={100} />
            <Tooltip 
                 cursor={{ fill: "hsl(var(--muted))" }}
                 contentStyle={{
                   background: "hsl(var(--background))",
                   border: "1px solid hsl(var(--border))",
                   borderRadius: "var(--radius)",
                 }}
                 formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`}
            />
            <Bar dataKey="value" barSize={40} radius={[4, 4, 4, 4]}>
                {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
            </Bar>
        </BarChart>
    </ResponsiveContainer>
  )
}
