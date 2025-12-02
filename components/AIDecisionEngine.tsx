

import React from 'react';
import { AIDecision } from '../types';
import { Brain, Terminal, ShieldCheck, Activity, ArrowRight, Zap, Layers } from 'lucide-react';

interface Props {
  decisions: AIDecision[];
  simulationLogs: string[];
}

const AIDecisionEngine: React.FC<Props> = ({ decisions, simulationLogs }) => {
  // Filtrar apenas as últimas decisões para exibir em destaque
  const latestDecisions = decisions.slice(0, 8); // Showing more because cards are smaller

  return (
    <div className="flex flex-col h-full space-y-6">
      
      {/* Header da IA - Keep stats but make it compact */}
      <div className="bg-cyber-gray border border-cyber-border p-6 rounded-lg flex items-center justify-between bg-[url('https://grainy-gradients.vercel.app/noise.svg')] shadow-lg relative overflow-hidden h-32 flex-none">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-purple-900/10 to-transparent pointer-events-none"></div>
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="p-3 bg-neon-purple/20 rounded-xl border border-neon-purple/40 shadow-[0_0_20px_rgba(124,58,237,0.3)]">
            <Brain size={32} className="text-neon-purple" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-3 tracking-tight">
              TITAN IA <span className="text-xs bg-neon-purple text-white px-2 py-0.5 rounded font-mono tracking-wide">V3.5 NOC</span>
            </h2>
            <p className="text-gray-400 text-xs font-mono mt-1">
              Active Model: Llama-3-70b-Instruct • 12ms Inference
            </p>
          </div>
        </div>
        
        <div className="flex gap-8 border-l border-white/10 pl-8 relative z-10">
           <div className="text-right">
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Decisions (24h)</p>
              <p className="text-2xl font-mono text-white font-bold mt-1">1,420</p>
           </div>
           <div className="text-right">
              <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Avg Latency Reduction</p>
              <p className="text-2xl font-mono text-neon-blue font-bold mt-1">-32ms</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        
        {/* Coluna Esquerda: COMPACT CARDS for Analysis */}
        <div className="col-span-12 xl:col-span-8 flex flex-col gap-3 overflow-y-auto pr-2 pb-4">
           <div className="flex justify-between items-center mb-1">
               <h3 className="text-neon-blue font-mono text-sm font-bold uppercase flex items-center gap-2 tracking-wider">
                 <Activity size={16} /> Últimas Análises de Roteamento
               </h3>
               <span className="text-[10px] text-gray-500 font-mono">LIVE FEED</span>
           </div>
           
           {latestDecisions.map(d => {
             const isV6 = d.protocol === 'IPv6';
             const accentColor = isV6 ? 'text-purple-400' : 'text-blue-400';
             const borderColor = isV6 ? 'border-purple-500/20' : 'border-blue-500/20';
             const bgBadge = isV6 ? 'bg-purple-900/30' : 'bg-blue-900/30';

             return (
               <div key={d.id} className={`bg-cyber-gray/80 border ${borderColor} hover:border-opacity-100 transition-all rounded-lg p-4 group relative overflow-hidden shadow-lg`}>
                  
                  {/* Top Row: Header Info */}
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-mono font-bold ${accentColor} ${bgBadge} px-2 py-0.5 rounded border ${isV6 ? 'border-purple-500/30' : 'border-blue-500/30'}`}>
                           {d.protocol}
                        </span>
                        <h4 className="text-lg font-bold text-white tracking-tight truncate max-w-md" title={d.targetPrefix}>
                            {d.targetPrefix} <span className="text-gray-500 text-xs font-normal">({d.affectedService})</span>
                        </h4>
                    </div>
                    <div className="text-right">
                       <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono">
                          <ShieldCheck size={12} className="text-neon-green"/> 
                          {(d.confidence * 100).toFixed(1)}% Conf.
                       </div>
                    </div>
                  </div>

                  {/* Middle Row: The Grid of Metrics (Compact) */}
                  <div className="grid grid-cols-12 gap-4 bg-black/20 rounded p-2 border border-white/5">
                      
                      {/* Reason (Left) */}
                      <div className="col-span-4 border-r border-white/5 pr-2 flex flex-col justify-center">
                          <p className="text-[10px] text-gray-400 leading-tight">
                              <span className="text-neon-red font-bold">Issue:</span> {d.reason}
                          </p>
                          <div className="mt-2 text-[10px] font-mono text-gray-500 flex items-center gap-1">
                              <Terminal size={10} /> {d.routerId}
                          </div>
                      </div>

                      {/* Before / After Metrics (Right) */}
                      <div className="col-span-8 grid grid-cols-2 gap-4">
                          {/* OLD ROUTE */}
                          <div className="relative">
                              <p className="text-[9px] uppercase text-gray-600 mb-1">Rota Anterior</p>
                              <p className="text-xs text-gray-300 font-mono truncate mb-1" title={d.sourceLink}>{d.sourceLink}</p>
                              <div className="flex gap-2 text-[10px] font-mono text-gray-400">
                                  <span>L: <b className="text-neon-red">{d.metricsBefore.latency}ms</b></span>
                                  <span>H: <b>{d.metricsBefore.hopCount}</b></span>
                                  {d.metricsBefore.loss > 0 && <span className="text-neon-red">Loss: {d.metricsBefore.loss}%</span>}
                              </div>
                          </div>
                          
                          {/* NEW ROUTE */}
                          <div className="relative pl-3 border-l border-white/10">
                              <p className="text-[9px] uppercase text-neon-green mb-1">Nova Rota</p>
                              <p className={`text-xs ${accentColor} font-mono truncate mb-1`} title={d.targetLink}>{d.targetLink}</p>
                              <div className="flex gap-2 text-[10px] font-mono text-gray-400">
                                  <span>L: <b className="text-neon-green">{d.metricsAfter.latency}ms</b></span>
                                  <span>H: <b>{d.metricsAfter.hopCount}</b></span>
                                  <span className="text-neon-green flex items-center gap-1"><Zap size={8}/> -{d.metricsBefore.latency - d.metricsAfter.latency}ms</span>
                              </div>
                          </div>
                      </div>
                  </div>

               </div>
             )
           })}
        </div>

        {/* Coluna Direita: Live Logs do Titan IA */}
        <div className="col-span-12 xl:col-span-4 bg-black border border-cyber-border rounded-xl flex flex-col font-mono text-xs overflow-hidden shadow-2xl h-full min-h-[500px]">
           <div className="p-4 border-b border-cyber-border bg-cyber-gray/20 flex justify-between items-center">
             <span className="text-gray-300 flex items-center gap-2 font-bold uppercase tracking-wider">
               <Terminal size={16} className="text-neon-blue" />
               titan-ia --stream
             </span>
             <div className="flex gap-1.5">
               <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
             </div>
           </div>
           
           <div className="flex-1 p-5 overflow-y-auto space-y-3 font-medium bg-[#020202]">
             {simulationLogs.map((log, i) => (
               <div key={i} className={`break-words leading-relaxed border-l-2 pl-3 py-1 ${
                 log.includes('WARN') ? 'border-amber-500/50 text-amber-500' :
                 log.includes('SUCCESS') ? 'border-blue-500/50 text-blue-400' :
                 log.includes('IPv6') ? 'border-purple-500/50 text-purple-400' :
                 log.includes('Titan IA') ? 'border-green-500/50 text-green-400' :
                 'border-gray-800 text-gray-500'
               }`}>
                 <span className="opacity-40 mr-2 text-[10px] block mb-0.5">{new Date().toLocaleTimeString()}</span>
                 {log}
               </div>
             ))}
             <div className="animate-pulse text-neon-blue text-lg">_</div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default AIDecisionEngine;
