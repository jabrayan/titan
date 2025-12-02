
import React, { useMemo } from 'react';
import { AIDecision } from '../types';
import { Check, X, Terminal, Clock, TrendingDown, ArrowRight, Zap, Activity, GitCommit, Timer } from 'lucide-react';

interface Props {
  decisions: AIDecision[];
  onAction: (id: string, action: 'APPROVE' | 'REJECT') => void;
  autoMode: boolean;
}

const TrafficEngineering: React.FC<Props> = ({ decisions, onAction, autoMode }) => {

  // Lógica de Prioridade baseada em OTIMIZAÇÃO, não segurança
  const sortedDecisions = useMemo(() => {
    const getScore = (d: AIDecision) => {
      let score = 0;
      if (d.status === 'PENDENTE') score += 1000;
      
      // Engenharia de Tráfego Scores
      const latencyDiff = d.metricsBefore.latency - d.metricsAfter.latency;
      const jitterDiff = d.metricsBefore.jitter - d.metricsAfter.jitter;

      if (d.estimatedTimeSaved > 45) score += 500; // Tarefas complexas (muito tempo salvo) priorizadas
      if (jitterDiff > 10) score += 300; // Correção crítica de qualidade (Voice/Gaming)
      if (latencyDiff > 20) score += 200; // Melhora de latência
      
      score += d.timestamp / 10000000000000; 
      
      return score;
    };

    return [...decisions].sort((a, b) => getScore(b) - getScore(a));
  }, [decisions]);

  const getImprovementType = (d: AIDecision) => {
     if (d.estimatedTimeSaved >= 45) return { icon: <Timer size={16} className="text-neon-green"/>, label: "ALTA COMPLEXIDADE AUTOMATIZADA", color: "border-l-neon-green" };
     if (d.metricsBefore.jitter > d.metricsAfter.jitter + 5) return { icon: <Activity size={16} className="text-neon-purple"/>, label: "ESTABILIDADE (JITTER)", color: "border-l-neon-purple" };
     return { icon: <Zap size={16} className="text-neon-blue"/>, label: "LATÊNCIA PURA", color: "border-l-neon-blue" };
  };

  return (
    <div className="flex flex-col h-full bg-cyber-gray/50 rounded-lg overflow-hidden border border-cyber-border relative">
      <div className="p-5 bg-cyber-black/90 border-b border-cyber-border flex justify-between items-center backdrop-blur z-10 sticky top-0">
        <div>
          <h3 className="text-white font-mono font-bold text-lg flex items-center gap-2">
            <GitCommit size={20} className="text-neon-blue" />
            Engenharia de Tráfego
          </h3>
          <p className="text-xs text-gray-500 font-mono mt-1">
            Fila de Otimização (Prioridade por Tempo de Engenharia Economizado)
          </p>
        </div>
        <div className={`px-3 py-1 rounded border text-xs font-mono font-bold flex items-center gap-2 ${autoMode ? 'border-neon-green/30 bg-neon-green/10 text-neon-green' : 'border-neon-amber/30 bg-neon-amber/10 text-neon-amber'}`}>
           <div className={`w-2 h-2 rounded-full ${autoMode ? 'bg-neon-green' : 'bg-neon-amber'} animate-pulse`}></div>
           {autoMode ? 'BGP PILOT: ATIVO' : 'BGP PILOT: MANUAL'}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
        
        {sortedDecisions.length === 0 && (
           <div className="flex flex-col items-center justify-center h-full text-gray-600 opacity-50">
              <Check size={48} className="mb-4"/>
              <p className="font-mono">Nenhuma oportunidade de otimização no momento.</p>
           </div>
        )}

        {sortedDecisions.map((decision) => {
          const style = getImprovementType(decision);
          
          return (
            <div 
              key={decision.id} 
              className={`bg-cyber-gray border border-cyber-border rounded-r-lg border-l-4 ${style.color} shadow-lg relative overflow-hidden group transition-all hover:translate-x-1`}
            >
              
              {/* Header */}
              <div className="flex justify-between items-center p-3 border-b border-white/5 bg-black/20">
                <div className="flex items-center gap-2">
                  {style.icon}
                  <span className="font-mono text-xs font-bold tracking-wider text-gray-300">{style.label}</span>
                  {decision.status === 'PENDENTE' && <span className="flex items-center gap-1 text-[10px] text-neon-amber animate-pulse"><Clock size={10}/> AGUARDANDO</span>}
                </div>
                <div className="font-mono text-xs text-gray-400">
                  {new Date(decision.timestamp).toLocaleTimeString('pt-BR')}
                </div>
              </div>

              <div className="p-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                
                {/* Info Principal */}
                <div className="md:col-span-5 flex flex-col justify-center">
                   <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] uppercase text-neon-blue border border-neon-blue/30 px-1 rounded bg-neon-blue/10">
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
                      <span className="text-neon-red line-through opacity-70 flex items-center gap-1">
                        {decision.sourceLink}
                        <TrendingDown size={10}/>
                      </span>
                      <ArrowRight size={12} className="text-gray-500"/>
                      <span className="text-neon-green font-bold">{decision.targetLink}</span>
                   </div>
                </div>

                {/* Métricas e Ganho */}
                <div className="md:col-span-5 grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="bg-black/30 p-2 rounded border border-white/5">
                        <p className="text-gray-500 mb-1">Tempo Economizado</p>
                        <div className="flex items-center gap-2">
                            <Clock size={16} className="text-neon-green"/>
                            <span className="text-neon-green text-sm font-bold">{decision.estimatedTimeSaved} min</span>
                        </div>
                    </div>
                    <div className="bg-black/30 p-2 rounded border border-white/5">
                        <p className="text-gray-500 mb-1">Jitter (ms)</p>
                        <div className="flex justify-between items-end">
                            <span className="text-gray-400 line-through">{decision.metricsBefore.jitter.toFixed(1)}</span>
                            <span className="text-neon-blue text-sm font-bold">{decision.metricsAfter.jitter.toFixed(1)}</span>
                        </div>
                    </div>
                    
                    {/* Terminal simples */}
                    <div className="col-span-2 mt-1 bg-black p-2 rounded border border-gray-800 text-[10px] text-gray-400 flex items-center gap-2 overflow-hidden">
                        <Terminal size={10} className="text-neon-purple min-w-[10px]" />
                        <span className="truncate opacity-70">{decision.bgpCommand}</span>
                    </div>
                </div>

                {/* Ações */}
                <div className="md:col-span-2 flex flex-col justify-center gap-2 border-l border-white/5 pl-4">
                  {decision.status === 'PENDENTE' && !autoMode ? (
                    <>
                      <button onClick={() => onAction(decision.id, 'APPROVE')} className="bg-neon-green/10 hover:bg-neon-green text-neon-green hover:text-black border border-neon-green/50 px-3 py-1 rounded text-[10px] font-bold uppercase transition-all">Aprovar</button>
                      <button onClick={() => onAction(decision.id, 'REJECT')} className="bg-neon-red/10 hover:bg-neon-red text-neon-red hover:text-white border border-neon-red/50 px-3 py-1 rounded text-[10px] font-bold uppercase transition-all">Rejeitar</button>
                    </>
                  ) : (
                    <div className="text-center">
                       <span className={`text-[10px] font-bold uppercase ${decision.status === 'APLICADO' ? 'text-neon-green' : 'text-gray-500'}`}>{decision.status}</span>
                    </div>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrafficEngineering;
