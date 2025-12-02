

import React, { useState } from 'react';
import { LinkSLA } from '../types';
import { Activity, AlertTriangle, CheckCircle, Zap, TrendingUp, Search, Layers } from 'lucide-react';

interface Props {
  slaStats: LinkSLA[];
}

const QualityGuard: React.FC<Props> = ({ slaStats }) => {
  const [protocolView, setProtocolView] = useState<'v4' | 'v6'>('v4');

  return (
    <div className="h-full flex flex-col gap-6">
       <div className="bg-cyber-gray border border-cyber-border rounded-lg p-6 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
               <Activity className="text-neon-red" /> SLA & Quality Guard
            </h2>
            <p className="text-sm text-gray-400 font-mono mt-1">
               Monitoramento em Tempo Real Dual Stack (Jitter, Latência, Loss, Routes)
            </p>
          </div>
          <div className="flex items-center gap-4">
             {/* Protocol Toggle */}
             <div className="bg-black rounded-lg p-1 flex border border-gray-800">
                <button 
                  onClick={() => setProtocolView('v4')}
                  className={`px-4 py-1 rounded text-xs font-bold transition-all flex items-center gap-2 ${protocolView === 'v4' ? 'bg-blue-600 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    <div className="w-2 h-2 rounded-full bg-blue-300"></div> IPv4
                </button>
                <button 
                  onClick={() => setProtocolView('v6')}
                  className={`px-4 py-1 rounded text-xs font-bold transition-all flex items-center gap-2 ${protocolView === 'v6' ? 'bg-purple-600 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
                >
                    <div className="w-2 h-2 rounded-full bg-purple-300"></div> IPv6
                </button>
             </div>

             <div className="text-right pl-4 border-l border-gray-700">
                <p className="text-[10px] text-gray-500 uppercase">Alertas Ativos</p>
                <p className="text-xl font-mono text-neon-red font-bold">2</p>
             </div>
          </div>
       </div>

       <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {slaStats.map((link) => {
             const metrics = protocolView === 'v4' ? link.v4 : link.v6;
             
             // Dynamic SLA check based on protocol specific metrics
             let status = 'COMPLIANT';
             if (metrics.loss > 0.5 || metrics.latency > 150) status = 'VIOLATED';
             else if (metrics.jitter > 10 || metrics.loss > 0.1) status = 'DEGRADED';

             const isViolated = status === 'VIOLATED';
             const isDegraded = status === 'DEGRADED';
             const statusColor = isViolated ? 'text-neon-red' : isDegraded ? 'text-neon-amber' : 'text-neon-green';
             const borderColor = isViolated ? 'border-neon-red' : isDegraded ? 'border-neon-amber' : 'border-cyber-border';
             const accentColor = protocolView === 'v4' ? 'text-blue-400' : 'text-purple-400';

             return (
               <div key={link.id} className={`bg-cyber-gray border ${borderColor} rounded-lg p-5 flex flex-col gap-4 relative group hover:shadow-lg transition-all`}>
                  
                  {/* Header */}
                  <div className="flex justify-between items-start">
                     <div>
                        <div className="flex items-center gap-2">
                           <Zap size={14} className={statusColor} />
                           <h3 className="text-lg font-bold text-white">{link.providerName}</h3>
                        </div>
                        <p className="text-xs text-gray-500 font-mono mt-0.5 flex items-center gap-1">
                           <Layers size={10} /> {link.interface}
                        </p>
                     </div>
                     <div className={`px-2 py-1 rounded border text-[10px] font-bold ${statusColor} border-current opacity-80`}>
                        {status}
                     </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-4 gap-2 mt-2">
                     <div className="bg-black/40 p-2 rounded text-center border border-white/5">
                        <p className={`text-[9px] ${accentColor} font-bold uppercase mb-1`}>Latency</p>
                        <p className={`text-sm font-mono font-bold ${metrics.latency > 120 ? 'text-neon-red' : 'text-white'}`}>
                           {metrics.latency}ms
                        </p>
                     </div>
                     <div className="bg-black/40 p-2 rounded text-center border border-white/5">
                        <p className={`text-[9px] ${accentColor} font-bold uppercase mb-1`}>Jitter</p>
                        <p className={`text-sm font-mono font-bold ${metrics.jitter > 10 ? 'text-neon-amber' : 'text-white'}`}>
                           {metrics.jitter}ms
                        </p>
                     </div>
                     <div className="bg-black/40 p-2 rounded text-center border border-white/5">
                        <p className={`text-[9px] ${accentColor} font-bold uppercase mb-1`}>Loss</p>
                        <p className={`text-sm font-mono font-bold ${metrics.loss > 0.1 ? 'text-neon-red' : 'text-white'}`}>
                           {metrics.loss}%
                        </p>
                     </div>
                      <div className="bg-black/40 p-2 rounded text-center border border-white/5">
                        <p className={`text-[9px] ${accentColor} font-bold uppercase mb-1`}>Routes</p>
                        <p className="text-sm font-mono font-bold text-white">
                           {(metrics.routesReceived / 1000).toFixed(0)}k
                        </p>
                     </div>
                  </div>

                  {/* Score Bar */}
                  <div>
                     <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-500 font-mono">Link Health ({protocolView})</span>
                        <span className={`font-bold ${statusColor}`}>{link.qualityScore}/100</span>
                     </div>
                     <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                        <div 
                           className={`h-full rounded-full transition-all duration-500 ${isViolated ? 'bg-neon-red' : isDegraded ? 'bg-neon-amber' : 'bg-neon-green'}`} 
                           style={{ width: `${link.qualityScore}%` }}
                        ></div>
                     </div>
                  </div>

                  {/* AI Insight */}
                  <div className="bg-black border border-gray-800 p-3 rounded text-xs text-gray-400 font-mono flex gap-2 items-start mt-auto">
                     <Search size={14} className="text-neon-purple mt-0.5 shrink-0" />
                     <p>
                        <span className="text-neon-purple font-bold">Titan Insight:</span> {link.aiAnalysis}
                     </p>
                  </div>

               </div>
             );
          })}
       </div>
    </div>
  );
};

export default QualityGuard;
