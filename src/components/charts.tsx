
"use client"

import { Bar, BarChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend, Cell, ScatterChart, Scatter, Label } from "recharts"

interface AllocationPieChartProps {
  data: {
    name: string;
    allocation: number;
  }[];
}

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];

export function AllocationPieChart({ data }: AllocationPieChartProps) {
  const chartData = data.map((item, index) => ({
    ...item,
    value: item.allocation,
    fill: COLORS[index % COLORS.length],
  }));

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
           formatter={(value, name) => [`${value}%`, name]}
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

interface RiskReturnScatterChartProps {
  data: {
    name: string;
    risk: 'Low' | 'Medium' | 'High';
    expectedReturn: number;
  }[];
}

export function RiskReturnScatterChart({ data }: RiskReturnScatterChartProps) {
  const riskToNumber = { Low: 1, Medium: 2, High: 3 };

  const chartData = data.map((item, index) => ({
    x: item.expectedReturn,
    y: riskToNumber[item.risk],
    name: item.name,
    fill: COLORS[index % COLORS.length]
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart
        margin={{
          top: 20,
          right: 30,
          bottom: 30,
          left: 30,
        }}
      >
        <XAxis
          type="number"
          dataKey="x"
          name="Expected Return"
          unit="%"
          domain={['dataMin - 2', 'dataMax + 2']}
        >
          <Label value="Expected Return (%)" offset={-25} position="insideBottom" />
        </XAxis>
        <YAxis
          type="number"
          dataKey="y"
          name="Risk Level"
          ticks={[1, 2, 3]}
          tickFormatter={(value) => ({ 1: 'Low', 2: 'Medium', 3: 'High' }[value] || '')}
          domain={[0.5, 3.5]}
        >
          <Label value="Risk Level" angle={-90} position="insideLeft" style={{ textAnchor: 'middle' }} />
        </YAxis>
        <Tooltip
          cursor={{ strokeDasharray: '3 3' }}
          contentStyle={{
            background: "hsl(var(--background))",
            border: "1px solid hsl(var(--border))",
            borderRadius: "var(--radius)",
          }}
          formatter={(value, name) => {
            if (name === 'Expected Return') return [`${value}%`, name];
            if (name === 'Risk Level') return [{ 1: 'Low', 2: 'Medium', 3: 'High' }[value as number] || '', name];
            return [value, name];
          }}
        />
        <Legend />
        <Scatter name="Recommended Schemes" data={chartData} fill="fill">
           {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  );
}
