"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { performanceData } from '../data/mock-data'

interface PerformanceChartProps {
  className?: string
}

export function PerformanceChart({ className }: PerformanceChartProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={performanceData}>
          <defs>
            <linearGradient id="colorPerformance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#5469d4" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#5469d4" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="date" 
            axisLine={false}
            tickLine={false}
            className="text-xs text-muted-foreground"
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            className="text-xs text-muted-foreground"
          />
          <Tooltip 
            contentStyle={{
              background: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
            labelStyle={{ color: '#374151' }}
          />
          <Area
            type="monotone"
            dataKey="performance"
            stroke="#5469d4"
            strokeWidth={2}
            fill="url(#colorPerformance)"
            name="Performance Score"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}