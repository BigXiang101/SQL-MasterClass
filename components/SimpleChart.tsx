
import React from 'react';
import { ChartConfig } from '../types';

interface SimpleChartProps {
  data: Record<string, any>[];
  config: ChartConfig;
  width?: number;
  height?: number;
}

export const SimpleChart: React.FC<SimpleChartProps> = ({ data, config, width = 600, height = 300 }) => {
  if (!data || data.length === 0) return null;

  // Layout Constants
  const padding = { top: 40, right: 30, bottom: 60, left: 60 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // 1. Prepare Data
  const values = data.map(d => parseFloat(d[config.yKey]) || 0);
  const labels = data.map(d => String(d[config.xKey]));

  const maxValue = Math.max(...values, 0) * 1.1; // Add 10% headroom
  const minValue = config.type === 'line' ? Math.min(...values) * 0.9 : 0;
  
  // Helper to map Value -> Y pixel
  const getY = (val: number) => {
    const range = maxValue - minValue;
    const ratio = (val - minValue) / (range || 1);
    return chartHeight - (ratio * chartHeight);
  };

  // 2. Render Bar Chart
  const renderBarChart = () => {
    const barWidth = Math.min(60, chartWidth / data.length * 0.6);
    const gap = (chartWidth - (barWidth * data.length)) / (data.length + 1);

    return data.map((item, idx) => {
      const val = parseFloat(item[config.yKey]) || 0;
      const barH = chartHeight - getY(val);
      const x = padding.left + gap + idx * (barWidth + gap);
      const y = padding.top + getY(val);

      return (
        <g key={idx}>
          <rect
            x={x}
            y={y}
            width={barWidth}
            height={barH}
            fill="#3b82f6"
            className="hover:opacity-80 transition-opacity"
          >
            <title>{`${labels[idx]}: ${val}`}</title>
          </rect>
          <text 
            x={x + barWidth / 2} 
            y={y - 5} 
            textAnchor="middle" 
            fill="white" 
            fontSize="10"
          >
            {val}
          </text>
          <text
            x={x + barWidth / 2}
            y={height - padding.bottom + 15}
            textAnchor="end"
            fill="#9ca3af"
            fontSize="10"
            transform={`rotate(-45, ${x + barWidth/2}, ${height - padding.bottom + 15})`}
          >
            {labels[idx]}
          </text>
        </g>
      );
    });
  };

  // 3. Render Line Chart
  const renderLineChart = () => {
    if (data.length < 2) return null;
    
    const stepX = chartWidth / (data.length - 1);
    
    // Generate Path Points
    const points = data.map((item, idx) => {
        const val = parseFloat(item[config.yKey]) || 0;
        const x = padding.left + (idx * stepX);
        const y = padding.top + getY(val);
        return `${x},${y}`;
    }).join(' ');

    // Render Dots and Labels
    const dots = data.map((item, idx) => {
        const val = parseFloat(item[config.yKey]) || 0;
        const x = padding.left + (idx * stepX);
        const y = padding.top + getY(val);
        return (
            <g key={idx}>
                <circle cx={x} cy={y} r={4} fill="#10b981" className="hover:r-6 transition-all">
                    <title>{`${labels[idx]}: ${val}`}</title>
                </circle>
                <text
                    x={x}
                    y={height - padding.bottom + 15}
                    textAnchor="end"
                    fill="#9ca3af"
                    fontSize="10"
                    transform={`rotate(-45, ${x}, ${height - padding.bottom + 15})`}
                >
                    {labels[idx]}
                </text>
            </g>
        );
    });

    return (
        <>
            <polyline points={points} fill="none" stroke="#10b981" strokeWidth="2" />
            {dots}
        </>
    );
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-[#1e1e1e] rounded-lg overflow-hidden border border-gray-700">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Y Axis Line */}
        <line x1={padding.left} y1={padding.top} x2={padding.left} y2={height - padding.bottom} stroke="#4b5563" />
        {/* X Axis Line */}
        <line x1={padding.left} y1={height - padding.bottom} x2={width - padding.right} y2={height - padding.bottom} stroke="#4b5563" />

        {/* Y Axis Label */}
        <text 
            x={padding.left - 40} 
            y={height / 2} 
            transform={`rotate(-90, ${padding.left - 40}, ${height/2})`} 
            fill="#9ca3af" 
            textAnchor="middle"
            fontSize="12"
        >
            {config.label}
        </text>

        {config.type === 'bar' ? renderBarChart() : renderLineChart()}
      </svg>
    </div>
  );
};
