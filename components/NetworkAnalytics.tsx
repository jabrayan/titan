
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { Share2, Server, Globe, Activity } from 'lucide-react';

const PROTOCOL_DATA = [
  { name: 'IPv4 Unicast', value: 65, color: '#3b82f6' },
  { name: 'IPv6 Unicast', value: 30, color: '#7c3aed' },
  { name: 'Multicast', value: 3, color: '#10b981' },
  { name: 'MPLS VPN', value: 2, color: '#f59e0b' },
];

const TRAFFIC_MIX_DATA = [
  { name: 'Netflix', cdn: 40, transit: 5, ptt: 55 },
  { name: 'Google', cdn: 60, transit: 10, ptt: 30 },
  { name: 'Facebook', cdn: 35, transit: 5, ptt: 60 },
  { name: 'Akamai', cdn: 20, transit: 30, ptt: 50 },
  { name: 'Cloudflare', cdn: 10, transit: 20, ptt: 70 },
];

const NetworkAnalytics: React.FC = () => {
  return (
    <div className="h-full flex flex-col gap-6">
      
      {/* Header Stat Cards */}
      <div className="grid grid-cols-4 gap-4">
         <div className="bg-cyber-gray border border-cyber-border p-4 rounded-lg flex items-center gap-4">
             <div className="p-3 bg-neon-blue/10 rounded-full">
                 <Globe size={20} className="text-neon-blue" />
             </div>
             <div>
                 <p className="text-gray-500 text-[10px] uppercase font-mono">Prefixos Recebidos (Full)</p>
                 <p className="text-xl font-bold text-white">942.102</p>
             </div>
         </div>
         <div className="bg-cyber-gray border border-cyber-border p-4 rounded-lg flex items-center gap-4">
             <div className="p-3 bg-neon-purple/10 rounded-full">
                 <Server size={20} className="text-neon-purple" />
             </div>
             <div>
                 <p className="text-gray-500 text-[10px] uppercase font-mono">Sessões BGP Up</p>
                 <p className="text-xl font-bold text-white">18/18</p>
             </div>
         </div>
         <div className="bg-cyber-gray border border-cyber-border p-4 rounded-lg flex items-center gap-4">
             <div className="p-3 bg-neon-green/10 rounded-full">
                 <Share2 size={20} className="text-neon-green" />
             </div>
             <div>
                 <p className="text-gray-500 text-[10px] uppercase font-mono">Peering Efficiency</p>
                 <p className="text-xl font-bold text-white">78%</p>
             </div>
         </div>
         <div className="bg-cyber-gray border border-cyber-border p-4 rounded-lg flex items-center gap-4">
            <div className="p-3 bg-neon-red/10 rounded-full">
                 <Activity size={20} className="text-neon-red" />
             </div>
             <div>
                 <p className="text-gray-500 text-[10px] uppercase font-mono">Rotas Flapping (24h)</p>
                 <p className="text-xl font-bold text-white">12</p>
             </div>
         </div>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
          
          {/* Protocol Distribution */}
          <div className="bg-cyber-gray border border-cyber-border rounded-lg p-6 flex flex-col">
              <h3 className="text-sm font-mono font-bold text-gray-300 mb-4 flex items-center gap-2">
                  <Activity size={16} /> Distribuição de Tráfego por Protocolo
              </h3>
              <div className="flex-1 w-full min-h-0 relative">
                  <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                          <Pie 
                            data={PROTOCOL_DATA} 
                            cx="50%" 
                            cy="50%" 
                            innerRadius={60} 
                            outerRadius={100} 
                            paddingAngle={5} 
                            dataKey="value"
                            stroke="none"
                          >
                            {PROTOCOL_DATA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip 
                             contentStyle={{ backgroundColor: '#000', borderColor: '#1f2937', color: '#fff' }}
                             itemStyle={{ fontFamily: 'monospace' }}
                          />
                          <Legend verticalAlign="bottom" height={36}/>
                      </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="text-center">
                          <p className="text-3xl font-bold text-white">1.2T</p>
                          <p className="text-[10px] text-gray-500 uppercase">Total Capacity</p>
                      </div>
                  </div>
              </div>
          </div>

          {/* ASN Traffic Composition */}
          <div className="bg-cyber-gray border border-cyber-border rounded-lg p-6 flex flex-col">
              <h3 className="text-sm font-mono font-bold text-gray-300 mb-4 flex items-center gap-2">
                  <Share2 size={16} /> Composição de Tráfego por ASN (Top 5)
              </h3>
              <div className="flex-1 w-full min-h-0">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={TRAFFIC_MIX_DATA} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#1f2937" />
                          <XAxis type="number" stroke="#6b7280" fontSize={10} />
                          <YAxis dataKey="name" type="category" stroke="#fff" fontSize={12} width={80} />
                          <Tooltip 
                             cursor={{fill: 'transparent'}}
                             contentStyle={{ backgroundColor: '#000', borderColor: '#1f2937', color: '#fff' }}
                          />
                          <Legend />
                          <Bar dataKey="cdn" name="Cache/CDN" stackId="a" fill="#3b82f6" barSize={20} />
                          <Bar dataKey="transit" name="IP Trânsito" stackId="a" fill="#ef4444" />
                          <Bar dataKey="ptt" name="IX/PTT" stackId="a" fill="#10b981" />
                      </BarChart>
                   </ResponsiveContainer>
              </div>
          </div>

      </div>
    </div>
  );
};

export default NetworkAnalytics;
