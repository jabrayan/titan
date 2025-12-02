
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface DataPoint {
  time: string;
  latency: number;
  throughput: number;
  packetLoss: number;
}

interface Props {
  data: DataPoint[];
}

const MetricsChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="h-72 w-full bg-cyber-gray border border-cyber-border rounded-lg p-4 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-neon-blue text-sm font-mono font-bold uppercase flex items-center gap-2">
          <span className="w-2 h-2 bg-neon-blue rounded-full animate-pulse"></span>
          QoE do Cliente Final & Tráfego
        </h3>
        <div className="flex gap-4 text-xs font-mono text-gray-500">
          <span className="flex items-center gap-1"><div className="w-2 h-2 bg-neon-blue rounded"></div>Throughput</span>
          <span className="flex items-center gap-1"><div className="w-2 h-2 bg-neon-red rounded"></div>Latência</span>
          <span className="flex items-center gap-1"><div className="w-2 h-2 bg-neon-amber rounded"></div>Perda (%)</span>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a324a" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#64748b" 
            tick={{fontSize: 10, fill: '#64748b'}} 
            tickLine={false}
          />
          <YAxis 
            yAxisId="left" 
            stroke="#3b82f6" 
            tick={{fontSize: 10, fill: '#3b82f6'}} 
            tickFormatter={(value) => `${value} Gbps`}
            domain={[0, 'auto']}
          />
          <YAxis 
            yAxisId="right" 
            orientation="right" 
            stroke="#ef4444" 
            tick={{fontSize: 10, fill: '#ef4444'}}
            tickFormatter={(value) => `${value}ms`} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0b0c15', borderColor: '#3b82f6', color: '#fff', borderRadius: '4px' }}
            itemStyle={{ fontSize: '12px', fontFamily: 'monospace' }}
            formatter={(value: number, name: string) => [
                name === 'packetLoss' ? `${value.toFixed(2)}%` : value.toFixed(1), 
                name === 'packetLoss' ? 'Perda' : name === 'latency' ? 'Latência' : 'Tráfego'
            ]}
          />
          <Area 
            yAxisId="left"
            type="monotone" 
            dataKey="throughput" 
            stroke="#3b82f6" 
            fillOpacity={1} 
            fill="url(#colorThroughput)" 
            strokeWidth={2}
          />
          <Area 
            yAxisId="right"
            type="monotone" 
            dataKey="latency" 
            stroke="#ef4444" 
            fillOpacity={1} 
            fill="url(#colorLatency)" 
            strokeWidth={2}
          />
           <Area 
            yAxisId="right"
            type="step" 
            dataKey="packetLoss" 
            stroke="#f59e0b" 
            fill="transparent" 
            strokeWidth={1}
            strokeDasharray="4 4"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MetricsChart;
