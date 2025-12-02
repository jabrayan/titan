

import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Clock, ShieldCheck, Activity, Zap, Layers, RefreshCw, Terminal, ArrowRight, AlertTriangle, CheckCircle } from 'lucide-react';
import { AIDecision, SystemLog, LinkSLA } from '../types';

interface Props {
  decisions: AIDecision[];
  logs: SystemLog[];
  metrics: {time: string, latency: number, throughput: number}[];
  slaStats: LinkSLA[];
}

const TitanNocDashboard: React.FC<Props> = ({ decisions, logs, metrics, slaStats }) => {
  const [timeRange, setTimeRange] = useState<'1h' | '2h' | '6h' | '24h'>('1h');
  const [refreshInterval, setRefreshInterval] = useState<number>(5000);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [progress, setProgress] = useState(0);

  // Auto Refresh Simulation Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setLastUpdate(new Date());
      setProgress(0);
    }, refreshInterval);

    const progressTimer = setInterval(() => {
      setProgress(old => Math.min(old + (100 / (refreshInterval / 100)), 100));
    }, 100);

    return () => {
      clearInterval(timer);
      clearInterval(progressTimer);
    };
  }, [refreshInterval]);

  // Chart Data Formatting
  const chartData = metrics.map(m => ({
      ...m,
      efficiency: (m.throughput / 150) * 100 + (Math.random() * 10)
  }));

  // Filter BGP Logs
  const bgpLogs = logs.filter(l => l.module === 'BGP_SPEAKER' || l.module === 'TITAN_IA_PREDICT').slice(0, 10);

  return (
    <div className="h-full flex flex-col gap-4 font-mono overflow-hidden">
      
      {/* Top Bar Controls */}
      <div className="flex justify-between items-center bg-black/40 border-b border-white/10 p-3 -mx-6 -mt-6 mb-1 backdrop-blur-md sticky top-0 z-20">
         <div className="flex items-center gap-4 px-6">
            <h2 className="text-lg font-bold text-white tracking-widest flex items-center gap-2">
                <Layers className="text-neon-blue" />
                TITAN NOC <span className="text-[10px] bg-neon-blue text-black px-2 py-0.5 rounded font-bold">TV DASHBOARD</span>
            </h2>
         </div>
         <div className="flex items-center gap-4 px-6">
            
            {/* Time Range Selector */}
            <div className="flex bg-gray-900 rounded p-0.5 border border-gray-800">
                {(['1h', '2h', '6h', '24h'] as const).map(range => (
                    <button 
                        key={range}
                        onClick={() => setTimeRange(range)}
                        className={`px-3 py-1 text-[10px] font-bold rounded transition-colors ${timeRange === range ? 'bg-neon-blue text-white' : 'text-gray-500 hover:text-white'}`}
                    >
                        {range.toUpperCase()}
                    </button>
                ))}
            </div>

            {/* Refresh Controls */}
            <div className="flex items-center gap-2 border-l border-gray-800 pl-4">
               <span className="text-[10px] text-gray-500 uppercase">Auto Refresh:</span>
               <select 
                  value={refreshInterval} 
                  onChange={(e) => setRefreshInterval(Number(e.target.value))}
                  className="bg-black border border-gray-800 text-white text-[10px] rounded px-2 py-1 outline-none focus:border-neon-green"
               >
                  <option value={5000}>5s</option>
                  <option value={10000}>10s</option>
                  <option value={30000}>30s</option>
                  <option value={60000}>1m</option>
               </select>
               
               <div className="relative w-5 h-5 flex items-center justify-center">
                  <RefreshCw size={12} className="text-neon-green animate-pulse" />
                  <svg className="absolute top-0 left-0 w-full h-full -rotate-90">
                    <circle cx="10" cy="10" r="8" fill="none" stroke="#333" strokeWidth="2" />
                    <circle 
                      cx="10" cy="10" r="8" fill="none" stroke="#4ade80" strokeWidth="2" 
                      strokeDasharray="50" 
                      strokeDashoffset={50 - (progress / 100) * 50} 
                      className="transition-all duration-100 linear"
                    />
                  </svg>
               </div>
            </div>
         </div>
      </div>

      {/* Main Grid Layout - 4 Quadrants */}
      <div className="flex-1 grid grid-cols-12 grid-rows-2 gap-4 min-h-0 pb-2">
          
          {/* Quadrant 1: Network Graph */}
          <div className="col-span-8 row-span-1 bg-cyber-gray border border-cyber-border rounded-lg p-4 flex flex-col relative overflow-hidden">
              <div className="flex justify-between items-center mb-2 z-10">
                  <h3 className="text-xs font-bold text-white flex items-center gap-2 uppercase">
                      <Activity className="text-neon-blue" size={14} /> Performance de Link (Throughput vs Efficiency)
                  </h3>
                  <div className="flex gap-4 text-[10px] text-gray-500">
                      <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded bg-neon-blue"></div> Eficiência</span>
                      <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded bg-neon-purple"></div> Throughput</span>
                  </div>
              </div>
              <div className="flex-1 w-full min-h-0 z-10">
                  <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                          <defs>
                              <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colorThr" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2}/>
                                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                              </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                          <XAxis dataKey="time" stroke="#6b7280" tick={{fontSize: 9}} tickLine={false} interval={4} />
                          <YAxis stroke="#6b7280" tick={{fontSize: 9}} tickLine={false} />
                          <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', fontSize: '10px' }} />
                          <Area type="monotone" dataKey="efficiency" stroke="#3b82f6" fillOpacity={1} fill="url(#colorEff)" strokeWidth={2} />
                          <Area type="monotone" dataKey="throughput" stroke="#7c3aed" fillOpacity={1} fill="url(#colorThr)" strokeWidth={2} />
                      </AreaChart>
                  </ResponsiveContainer>
              </div>
              {/* Background Effect */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,23,0)_0%,rgba(18,18,23,1)_100%)] pointer-events-none"></div>
          </div>

          {/* Quadrant 2: SLA & Quality Guard Summary */}
          <div className="col-span-4 row-span-1 bg-cyber-gray border border-cyber-border rounded-lg p-4 flex flex-col overflow-hidden">
              <div className="flex justify-between items-center mb-3">
                 <h3 className="text-xs font-bold text-white flex items-center gap-2 uppercase">
                      <ShieldCheck className="text-neon-green" size={14} /> SLA & Quality Guard
                  </h3>
                  <span className="text-[10px] text-gray-500">{slaStats.length} Interfaces</span>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 scanline">
                  {slaStats.map(sla => (
                      <div key={sla.id} className="bg-black/40 p-2 rounded border border-white/5">
                          <div className="flex justify-between items-center mb-1">
                              <span className="text-[10px] font-bold text-gray-300">{sla.providerName}</span>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                                  sla.slaStatus === 'VIOLATED' ? 'bg-red-900/30 text-red-500' : 
                                  sla.slaStatus === 'DEGRADED' ? 'bg-amber-900/30 text-amber-500' : 'bg-green-900/30 text-green-500'
                              }`}>{sla.slaStatus}</span>
                          </div>
                          
                          <div className="flex justify-between text-[9px] text-gray-500 mb-1 font-mono">
                              <span>Lat: {sla.v4.latency}ms</span>
                              <span>Jitter: {sla.v4.jitter}ms</span>
                              <span>Loss: {sla.v4.loss}%</span>
                          </div>

                          <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                            <div 
                                className={`h-full ${sla.qualityScore > 90 ? 'bg-neon-green' : sla.qualityScore > 70 ? 'bg-neon-amber' : 'bg-neon-red'}`} 
                                style={{width: `${sla.qualityScore}%`}}
                            ></div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>

          {/* Quadrant 3: Latest Optimizations */}
          <div className="col-span-6 row-span-1 bg-cyber-gray border border-cyber-border rounded-lg p-4 flex flex-col overflow-hidden">
               <h3 className="text-xs font-bold text-white flex items-center gap-2 uppercase mb-3">
                  <Zap className="text-neon-amber" size={14} /> Últimas Otimizações em Ação
              </h3>
              <div className="flex-1 overflow-y-auto">
                  <table className="w-full text-left border-collapse">
                      <thead className="sticky top-0 bg-cyber-gray z-10 text-[9px] uppercase text-gray-500 font-mono border-b border-gray-800">
                          <tr>
                              <th className="pb-2">Hora</th>
                              <th className="pb-2">Alvo (ASN)</th>
                              <th className="pb-2">Ação</th>
                              <th className="pb-2 text-right">Ganho</th>
                          </tr>
                      </thead>
                      <tbody className="text-[10px] font-mono divide-y divide-gray-800">
                          {decisions.slice(0, 8).map(d => (
                              <tr key={d.id} className="group hover:bg-white/5 transition-colors">
                                  <td className="py-2 text-gray-400">{new Date(d.timestamp).toLocaleTimeString()}</td>
                                  <td className="py-2 text-white font-bold">{d.targetPrefix}</td>
                                  <td className="py-2">
                                      <div className="flex items-center gap-1">
                                          <span className="text-gray-500 line-through">{d.sourceLink.split(' ')[0]}</span>
                                          <ArrowRight size={8} className="text-gray-600"/>
                                          <span className="text-neon-blue">{d.targetLink.split(' ')[0]}</span>
                                      </div>
                                  </td>
                                  <td className="py-2 text-right text-neon-green">
                                      {d.metricsBefore.latency - d.metricsAfter.latency}ms
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </div>

          {/* Quadrant 4: BGP Logs */}
          <div className="col-span-6 row-span-1 bg-black border border-cyber-border rounded-lg p-4 flex flex-col overflow-hidden relative shadow-inner">
               <h3 className="text-xs font-bold text-gray-400 flex items-center gap-2 uppercase mb-3 border-b border-gray-800 pb-2">
                  <Terminal className="text-gray-500" size={14} /> BGP System Log
              </h3>
              <div className="flex-1 overflow-y-auto font-mono text-[10px] space-y-1.5 scrollbar-thin">
                  {bgpLogs.map((log) => (
                      <div key={log.id} className="flex gap-2">
                          <span className="text-gray-600 shrink-0">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
                          <span className={`truncate ${
                              log.level === 'WARN' ? 'text-neon-amber' : 
                              log.level === 'SUCCESS' ? 'text-neon-green' : 
                              log.level === 'ERROR' ? 'text-neon-red' : 'text-gray-300'
                          }`}>
                              <span className="font-bold mr-1">[{log.level}]</span>
                              {log.message}
                          </span>
                      </div>
                  ))}
                  <div className="animate-pulse text-neon-green mt-2">_</div>
              </div>
          </div>

      </div>
    </div>
  );
};

export default TitanNocDashboard;
