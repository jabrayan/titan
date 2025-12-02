
import React, { useMemo } from 'react';
import { AIDecision } from '../types';
import { Check, X, Terminal, Clock, ShieldAlert, ArrowRight, AlertTriangle, Zap, Server, Shield, Activity } from 'lucide-react';

interface Props {
  decisions: AIDecision[];
  onAction: (id: string, action: 'APPROVE' | 'REJECT') => void;
  autoMode: boolean;
}

const EventsControl: React.FC<Props> = ({ decisions, onAction, autoMode }) => {

  // Lógica de Prioridade e Ordenação
  const sortedDecisions = useMemo(() => {
    const getScore = (d: AIDecision) => {
      let score = 0;
      // 1. Status: PENDENTE tem prioridade máxima no modo manual
      if (d.status === 'PENDENTE') score += 1000;
      
      // 2. Tipo de Ação (Criticidade)
      if (d.type === 'BLACKHOLE') score += 500; // Segurança Crítica
      if (d.type === 'REROUTE' && d.metricsBefore.loss > 0) score += 300; // Mitigação de Perda
      if (d.type === 'REROUTE') score += 100; // Latência
      
      // 3. Recência (Timestamp) - desempate
      score += d.timestamp / 10000000000000; 
      
      return score;
    };

    return [...decisions].sort((a, b) => getScore(b) - getScore(a));
  }, [decisions]);

  const getPriorityStyle = (type: string, status: string) => {
    if (status === 'PENDENTE') return { color: 'border-l-neon-amber', icon: <Clock size={18} className="text-neon-amber animate-pulse"/>, label: 'AGUARDANDO APROVAÇÃO' };
    if (type === 'BLACKHOLE') return { color: 'border-l-neon-red', icon: <ShieldAlert size={18} className="text-neon-red"/>, label: 'SEGURANÇA CRÍTICA' };
    if (type === 'REROUTE') return { color: 'border-l-neon-blue', icon: <Zap size={18} className="text-neon-blue"/>, label: 'ALTA PERFORMANCE' };
    return { color: 'border-l-gray-500', icon: <Activity size={18} className="text-gray-400"/>, label: 'OTIMIZAÇÃO PADRÃO' };
  };

  return (
    <div className="flex flex-col h-full bg-cyber-gray/50 rounded-lg overflow-hidden border border-cyber-border relative">
      <div className="p-5 bg-cyber-black/90 border-b border-cyber-border flex justify-between items-center backdrop-blur z-10 sticky top-0">
        <div>
          <h3 className="text-white font-mono font-bold text-lg flex items-center gap-2">
            <Shield size={20} className="text-neon-purple" />
            Console de Operações BGP
          </h3>
          <p className="text-xs text-gray-500 font-mono mt-1">
            Fila priorizada por impacto e urgência
          </p>
        </div>
        <div className={`px-3 py-1 rounded border text-xs font-mono font-bold flex items-center gap-2 ${autoMode ? 'border-neon-green/30 bg-neon-green/10 text-neon-green' : 'border-neon-amber/30 bg-neon-amber/10 text-neon-amber'}`}>
           <div className={`w-2 h-2 rounded-full ${autoMode ? 'bg-neon-green' : 'bg-neon-amber'} animate-pulse`}></div>
           {autoMode ? 'MODO AUTÔNOMO ATIVO' : 'MODO SUPERVISÃO MANUAL'}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
        
        {sortedDecisions.length === 0 && (
           <div className="flex flex-col items-center justify-center h-full text-gray-600 opacity-50">
              <Check size={48} className="mb-4"/>
              <p className="font-mono">Nenhum evento pendente ou recente.</p>
           </div>
        )}

        {sortedDecisions.map((decision) => {
          const style = getPriorityStyle(decision.type, decision.status);
          
          return (
            <div 
              key={decision.id} 
              className={`bg-cyber-gray border border-cyber-border rounded-r-lg border-l-4 ${style.color} shadow-lg relative overflow-hidden group transition-all hover:translate-x-1`}
            >
              {/* Background accent */}
              <div className="absolute top-0 right-0 p-2 opacity-10 pointer-events-none">
                 <h1 className="text-6xl font-black text-white">{decision.type.substring(0,2)}</h1>
              </div>

              {/* Header */}
              <div className="flex justify-between items-center p-3 border-b border-white/5 bg-black/20">
                <div className="flex items-center gap-2">
                  {style.icon}
                  <span className="font-mono text-xs font-bold tracking-wider text-gray-300">{style.label}</span>
                  <span className="text-[10px] text-gray-600 font-mono">| {decision.id}</span>
                </div>
                <div className="font-mono text-xs text-gray-400">
                  {new Date(decision.timestamp).toLocaleTimeString('pt-BR')}
                </div>
              </div>

              <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                
                {/* Info Principal */}
                <div className="md:col-span-5 flex flex-col justify-center">
                   <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] uppercase text-neon-purple border border-neon-purple/30 px-1 rounded bg-neon-purple/10">
                        {decision.affectedService}
                      </span>
                      <span className="text-gray-500 text-[10px]">ASN Destino:</span>
                   </div>
                   <h4 className="text-lg font-bold text-white mb-2">{decision.targetPrefix}</h4>
                   <p className="text-xs text-gray-400 leading-relaxed mb-3 border-l-2 border-gray-700 pl-2">
                     "{decision.reason}"
                   </p>
                   
                   {/* Rota Visual */}
                   <div className="flex items-center gap-2 text-xs font-mono bg-black/40 p-2 rounded border border-white/5 w-fit">
                      <span className="text-neon-red line-through opacity-70">{decision.sourceLink}</span>
                      <ArrowRight size={12} className="text-gray-500"/>
                      <span className="text-neon-green font-bold">{decision.targetLink}</span>
                   </div>
                </div>

                {/* Comando BGP (Terminal View) */}
                <div className="md:col-span-5">
                   <div className="flex items-center gap-1 text-gray-500 mb-1">
                      <Terminal size={12} />
                      <span className="text-[10px] font-mono uppercase">Router: {decision.routerId}</span>
                   </div>
                   <div className="bg-black border border-gray-800 rounded p-3 font-mono text-[11px] text-gray-300 shadow-inner relative group-hover:border-neon-blue/30 transition-colors">
                      <div className="absolute top-2 right-2 flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500/50"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500/50"></div>
                      </div>
                      <span className="text-neon-blue select-none mr-2">$</span>
                      <span className="whitespace-pre-wrap">{decision.bgpCommand}</span>
                   </div>
                </div>

                {/* Ações / Status */}
                <div className="md:col-span-2 flex flex-col justify-center gap-2 border-l border-white/5 pl-4">
                  
                  {decision.status === 'PENDENTE' && !autoMode ? (
                    <>
                      <button 
                        onClick={() => onAction(decision.id, 'APPROVE')}
                        className="flex items-center justify-center gap-2 bg-neon-green/10 hover:bg-neon-green text-neon-green hover:text-black border border-neon-green/50 px-3 py-2 rounded text-xs font-bold transition-all uppercase"
                      >
                        <Check size={14} /> Aplicar
                      </button>
                      <button 
                         onClick={() => onAction(decision.id, 'REJECT')}
                         className="flex items-center justify-center gap-2 bg-neon-red/10 hover:bg-neon-red text-neon-red hover:text-white border border-neon-red/50 px-3 py-2 rounded text-xs font-bold transition-all uppercase"
                      >
                        <X size={14} /> Rejeitar
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full gap-2 opacity-80">
                       {decision.status === 'APLICADO' && <Check size={24} className="text-neon-green" />}
                       {decision.status === 'REJEITADO' && <X size={24} className="text-gray-500" />}
                       {decision.status === 'REVERTIDO' && <AlertTriangle size={24} className="text-neon-red" />}
                       <span className={`text-[10px] font-bold uppercase tracking-wider ${
                           decision.status === 'APLICADO' ? 'text-neon-green' : 'text-gray-500'
                       }`}>
                         {decision.status}
                       </span>
                    </div>
                  )}
                </div>

              </div>
              
              {/* Bottom Metrics Bar */}
              <div className="bg-black/40 px-4 py-2 flex gap-6 text-[10px] font-mono border-t border-white/5">
                 <span className="text-gray-500">Métricas Estimadas:</span>
                 <span className={decision.metricsAfter.latency < decision.metricsBefore.latency ? 'text-neon-green' : 'text-gray-400'}>
                    Lat: {decision.metricsBefore.latency}ms → {decision.metricsAfter.latency}ms
                 </span>
                 <span className={decision.metricsAfter.loss < decision.metricsBefore.loss ? 'text-neon-green' : 'text-gray-400'}>
                    Loss: {decision.metricsBefore.loss}% → {decision.metricsAfter.loss}%
                 </span>
                 <span className="text-neon-purple ml-auto">
                    Confiança IA: {(decision.confidence * 100).toFixed(1)}%
                 </span>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventsControl;
