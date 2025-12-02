import React, { useState } from 'react';
import { AIDecision } from '../types';
import { ArrowRight, Terminal, ChevronDown, ChevronUp } from 'lucide-react';

interface Props {
  decisions: AIDecision[];
  onRollback: (id: string) => void;
  onShowDetails: (decision: AIDecision) => void;
  theme: 'CYBER_BLUE' | 'MATRIX_GREEN';
}

const AIDecisionFeed: React.FC<Props> = ({ decisions, onRollback, onShowDetails, theme }) => {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpand = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setExpandedIds(prev => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
    });
  };
  
  const isGreen = theme === 'MATRIX_GREEN';
  const headerClass = isGreen 
    ? "bg-green-900/20 text-green-500 border-green-900" 
    : "bg-blue-900/20 text-blue-300 border-blue-900/30";
  
  const rowClass = isGreen
    ? "border-green-900/30 hover:bg-green-900/10 text-green-400"
    : "border-gray-800 hover:bg-white/5 text-gray-300";

  const getStatusColor = (saturation: number) => {
    if (saturation >= 95) return { color: 'text-neon-red', bg: 'bg-neon-red', label: 'INATIVO' };
    if (saturation >= 70) return { color: 'text-neon-amber', bg: 'bg-neon-amber', label: 'CONGEST.' };
    return { color: 'text-neon-green', bg: 'bg-neon-green', label: 'ATIVO' };
  };

  return (
    <div className="w-full h-full overflow-hidden flex flex-col font-mono text-xs">
      {/* Table Header */}
      <div className={`grid grid-cols-12 gap-2 p-3 font-bold uppercase tracking-wider border-b ${headerClass}`}>
        <div className="col-span-1">Hora</div>
        <div className="col-span-2">Serviço</div>
        <div className="col-span-2">Alvo (ASN)</div>
        <div className="col-span-2">Status Link (Orig/Dest)</div>
        <div className="col-span-2">Engenharia (Rota)</div>
        <div className="col-span-2">Melhoria (Latência)</div>
        <div className="col-span-1 text-right pr-2">Status</div>
      </div>

      {/* Table Body */}
      <div className="flex-1 overflow-y-auto scanline">
        {decisions.length === 0 && (
          <div className="p-8 text-center opacity-50">
            Aguardando análise de engenharia do Titan IA...
          </div>
        )}
        
        {decisions.map((decision) => {
          const sourceStatus = getStatusColor(decision.metricsBefore.saturation);
          const targetStatus = getStatusColor(decision.metricsAfter.saturation); 
          const isExpanded = expandedIds.has(decision.id);

          return (
            <div 
                key={decision.id} 
                className={`flex flex-col border-b transition-colors ${rowClass}`}
                onClick={() => onShowDetails(decision)}
            >
              
              {/* Main Row Info */}
              <div className="grid grid-cols-12 gap-2 p-3 items-center cursor-pointer">
                  {/* Timestamp */}
                  <div className="col-span-1 opacity-70">
                    {new Date(decision.timestamp).toLocaleTimeString('pt-BR')}
                  </div>

                  {/* Service */}
                  <div className="col-span-2 font-bold flex items-center gap-2 truncate">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isGreen ? 'bg-green-500' : 'bg-neon-blue'}`}></span>
                    {decision.affectedService.split(' ')[0]}
                  </div>

                  {/* Target */}
                  <div className="col-span-2 truncate opacity-90" title={decision.targetPrefix}>
                    {decision.targetPrefix}
                  </div>

                  {/* Link Status */}
                  <div className="col-span-2 flex flex-col justify-center gap-1 text-[9px]">
                     {/* Source Status */}
                     <div className="flex items-center gap-1.5" title={`Origem: ${decision.sourceLink} (${decision.metricsBefore.saturation}%)`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${sourceStatus.bg} animate-pulse`}></div>
                        <span className="opacity-50 w-8">ORIG:</span>
                        <span className={`${sourceStatus.color} font-bold`}>{sourceStatus.label}</span>
                     </div>
                     {/* Target Status */}
                     <div className="flex items-center gap-1.5" title={`Destino: ${decision.targetLink} (${decision.metricsAfter.saturation}%)`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${targetStatus.bg}`}></div>
                        <span className="opacity-50 w-8">DEST:</span>
                        <span className={`${targetStatus.color} font-bold`}>{targetStatus.label}</span>
                     </div>
                  </div>

                  {/* Route Change */}
                  <div className="col-span-2 flex flex-col justify-center text-[10px]">
                    <span className="opacity-60 line-through truncate w-full" title={decision.sourceLink}>{decision.sourceLink}</span>
                    <div className="flex items-center gap-1">
                       <ArrowRight size={10} className={isGreen ? "text-green-500" : "text-blue-500"} />
                       <span className={isGreen ? "text-green-300 font-bold truncate w-full" : "text-white font-bold truncate w-full"} title={decision.targetLink}>{decision.targetLink}</span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="col-span-2 flex flex-col justify-center">
                    <span className={decision.metricsAfter.latency < decision.metricsBefore.latency ? (isGreen ? "text-green-400" : "text-neon-green") : "opacity-50"}>
                        L: {decision.metricsBefore.latency}ms → {decision.metricsAfter.latency}ms
                    </span>
                    <div className="flex items-center gap-1 text-neon-blue text-[10px]">
                        <span>Economia: {decision.estimatedTimeSaved}m</span>
                    </div>
                  </div>

                  {/* Status & Toggle */}
                  <div className="col-span-1 text-right pr-2 flex items-center justify-end gap-2">
                      <span className={`px-1.5 py-0.5 rounded border text-[9px] ${
                          decision.status === 'APLICADO' 
                              ? (isGreen ? "border-green-500 text-green-500" : "border-neon-green text-neon-green bg-neon-green/10")
                              : (isGreen ? "border-green-900 text-green-700" : "border-gray-600 text-gray-500")
                      }`}>
                          {decision.status}
                      </span>
                      <button 
                        onClick={(e) => toggleExpand(e, decision.id)}
                        className={`p-1 rounded hover:bg-white/10 transition-colors ${isExpanded ? 'bg-white/10 text-white' : 'text-gray-500'}`}
                      >
                        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                  </div>
              </div>

              {/* BGP Command Row (Expandable) */}
              {isExpanded && (
                  <div className="px-3 pb-3 animate-in slide-in-from-top-2 fade-in duration-200">
                      <div className={`flex flex-col gap-2 px-3 py-2 rounded border text-[10px] font-mono ${
                       isGreen ? "bg-green-950/30 border-green-900/50 text-green-600" : "bg-black/40 border-gray-800 text-gray-300 shadow-inner"
                     }`}>
                       <div className="flex items-center justify-between opacity-60 border-b border-white/5 pb-1 mb-1">
                          <div className="flex items-center gap-2">
                             <Terminal size={10} />
                             <span className="font-bold uppercase tracking-wider">Comando BGP (Generated)</span>
                          </div>
                          <span className="text-[9px]">Router: {decision.routerId}</span>
                       </div>
                       <div className="flex gap-2">
                           <span className={isGreen ? "text-green-500 select-none" : "text-neon-purple select-none"}>$</span>
                           <span className="tracking-wide font-mono break-all">{decision.bgpCommand}</span>
                       </div>
                     </div>
                  </div>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AIDecisionFeed;