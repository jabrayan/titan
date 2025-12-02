
import React from 'react';
import { AIDecision } from '../types';
import { ArrowRight, Activity, Clock, Server, Zap } from 'lucide-react';

interface Props {
  decisions: AIDecision[];
}

const RealTimeRoutes: React.FC<Props> = ({ decisions }) => {
  return (
    <div className="flex flex-col h-full bg-cyber-gray/50 rounded-lg overflow-hidden border border-cyber-border relative">
      <div className="p-5 bg-cyber-black/90 border-b border-cyber-border flex justify-between items-center backdrop-blur z-10 sticky top-0">
        <div>
          <h3 className="text-white font-mono font-bold text-lg flex items-center gap-2">
            <Activity size={20} className="text-neon-green" />
            Live Route Feed
          </h3>
          <p className="text-xs text-gray-500 font-mono mt-1">
            Monitoramento em tempo real de alterações na FIB (IPv4/IPv6)
          </p>
        </div>
        <div className="flex gap-2">
            <span className="flex items-center gap-1 text-[10px] bg-blue-900/20 text-blue-400 px-2 py-1 rounded border border-blue-900/30">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> IPv4 Events
            </span>
             <span className="flex items-center gap-1 text-[10px] bg-purple-900/20 text-purple-400 px-2 py-1 rounded border border-purple-900/30">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div> IPv6 Events
            </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-black font-mono">
         {decisions.map((d) => {
             const isV6 = d.protocol === 'IPv6';
             const borderColor = isV6 ? 'border-purple-500/30' : 'border-blue-500/30';
             const textColor = isV6 ? 'text-purple-400' : 'text-blue-400';
             const bgHover = isV6 ? 'hover:bg-purple-900/10' : 'hover:bg-blue-900/10';

             return (
                 <div key={d.id} className={`border-l-2 ${borderColor} bg-[#050505] p-3 rounded-r flex items-center justify-between text-xs group ${bgHover} transition-colors`}>
                     <div className="flex flex-col gap-1 w-1/4">
                         <div className="flex items-center gap-2 text-gray-500">
                             <Clock size={10} />
                             <span>{new Date(d.timestamp).toLocaleTimeString()}</span>
                             <span className={`px-1 rounded text-[9px] font-bold ${isV6 ? 'bg-purple-900/50 text-purple-300' : 'bg-blue-900/50 text-blue-300'}`}>
                                 {d.protocol}
                             </span>
                         </div>
                         <div className="text-gray-300 font-bold truncate" title={d.targetPrefix}>
                             {d.targetPrefix}
                         </div>
                     </div>

                     <div className="flex items-center gap-2 w-1/4">
                         <Server size={10} className="text-gray-600" />
                         <span className="text-gray-500 uppercase">{d.type}</span>
                     </div>

                     <div className="flex items-center gap-3 w-1/3 justify-center">
                         <span className="text-gray-500 line-through opacity-50 truncate max-w-[80px]">{d.sourceLink}</span>
                         <ArrowRight size={10} className={textColor} />
                         <span className={`font-bold truncate max-w-[80px] ${textColor}`}>{d.targetLink}</span>
                     </div>

                     <div className="flex flex-col items-end w-1/6">
                         <div className="flex items-center gap-1 text-neon-green font-bold">
                             <Zap size={10} />
                             -{d.metricsBefore.latency - d.metricsAfter.latency}ms
                         </div>
                         <div className="text-[9px] text-gray-600">
                            Latency Delta
                         </div>
                     </div>
                 </div>
             )
         })}
         <div className="flex items-center gap-2 text-neon-green animate-pulse p-2">
             <Activity size={12} />
             Listening for BGP updates...
         </div>
      </div>
    </div>
  );
};

export default RealTimeRoutes;
