'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DataInsightPanelProps {
  variant: 'chart' | 'table' | 'text';
  data: {
    labels: string[];
    values: number[];
  };
}

export function DataInsightPanel({ variant, data }: DataInsightPanelProps) {
  const chartData = data.labels.map((label, index) => ({
    name: label,
    value: data.values[index],
  }));

  if (variant === 'chart') {
    return (
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(240, 10%, 8%)',
                border: '1px solid #374151',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="hsl(43, 96%, 50%)"
              strokeWidth={2}
              dot={{ fill: 'hsl(43, 96%, 50%)', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left py-3 px-4 text-textSecondary font-medium">Day</th>
              <th className="text-right py-3 px-4 text-textSecondary font-medium">Volume</th>
              <th className="text-right py-3 px-4 text-textSecondary font-medium">Change</th>
            </tr>
          </thead>
          <tbody>
            {data.labels.map((label, index) => {
              const change = index > 0 ? ((data.values[index] - data.values[index - 1]) / data.values[index - 1] * 100).toFixed(2) : '0.00';
              const isPositive = parseFloat(change) >= 0;
              
              return (
                <tr key={index} className="border-b border-gray-800 hover:bg-gray-800 transition-colors">
                  <td className="py-3 px-4">{label}</td>
                  <td className="py-3 px-4 text-right font-mono">${data.values[index].toLocaleString()}</td>
                  <td className={`py-3 px-4 text-right ${isPositive ? 'text-success' : 'text-error'}`}>
                    {isPositive ? '+' : ''}{change}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="prose prose-invert max-w-none">
      <h3 className="text-xl font-semibold mb-4">Weekly Analysis Summary</h3>
      <p className="text-textSecondary mb-4">
        The BSC network has shown strong growth over the past week, with total transaction volume reaching ${data.values.reduce((a, b) => a + b, 0).toLocaleString()}.
      </p>
      <ul className="space-y-2 text-textSecondary">
        <li>Peak activity observed on {data.labels[data.values.indexOf(Math.max(...data.values))]} with ${Math.max(...data.values).toLocaleString()} in volume</li>
        <li>Average daily volume: ${(data.values.reduce((a, b) => a + b, 0) / data.values.length).toLocaleString()}</li>
        <li>Week-over-week growth: +{((data.values[data.values.length - 1] - data.values[0]) / data.values[0] * 100).toFixed(2)}%</li>
      </ul>
    </div>
  );
}
