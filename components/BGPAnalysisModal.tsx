
import React from 'react';
import { AIDecision } from '../types';
import { X, Network, FileCode, Server, Activity, Globe, CheckCircle } from 'lucide-react';

interface Props {
  decision: AIDecision;
  onClose: () => void;
}

const BGPAnalysisModal: React.FC<Props> = ({ decision, onClose }) => {
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#0a0a0f] border border-cyber-border w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl relative">
        
        {/* Header */}
        <div className="sticky top-0 bg-[#0a0a0f]/95 border-b border-cyber-border p-6 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-neon-blue/10 rounded border border-neon-blue/30">
              <Network className="text-neon-blue" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-mono uppercase tracking-tight">Relatório de Automação BGP</h2>
              <p className="text-xs text-gray-400 font-mono flex items-center gap-2">
                ID: <span className="text-white">{decision.id}</span> • Vendor: <span className="text-neon-red font-bold">Huawei NE-8000</span>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="text-gray-400" />
          </button>
        </div>

        <div className="p-8 space-y-8">

          {/* Section 1: Dados Principais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-black/40 border border-cyber-border p-4 rounded-lg flex flex-col justify-between group hover:border-neon-blue/50 transition-colors">
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase mb-2">
                   <Server size={14} /> Protocolo / Vendor
                </div>
                <div>
                   <p className="text-xl font-bold text-neon-blue">BGP-4 / VRP</p>
                   <p className="text-xs text-gray-400 font-mono">Huawei Network Engine</p>
                </div>
             </div>

             <div className="bg-black/40 border border-cyber-border p-4 rounded-lg flex flex-col justify-between group hover:border-neon-purple/50 transition-colors">
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase mb-2">
                   <Globe size={14} /> Prefixo Alvo (IP)
                </div>
                <div>
                   <p className="text-lg font-bold text-white truncate" title={decision.targetPrefix}>{decision.targetPrefix}</p>
                   <p className="text-xs text-gray-400 font-mono">{decision.affectedService}</p>
                </div>
             </div>
          </div>

          {/* Section 2: Detalhes da Rota, Latência e Saltos */}
          <div className="bg-gradient-to-r from-neon-blue/5 to-transparent border border-neon-blue/20 rounded-lg p-6 relative overflow-hidden">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Network size={120} className="text-neon-blue" />
             </div>

             <h3 className="text-neon-blue font-bold font-mono text-sm mb-6 flex items-center gap-2 uppercase">
                <Activity size={16} /> Análise de Performance: Saltos e Latência
             </h3>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
                
                {/* Rota Anterior */}
                <div className="relative border-r border-gray-800 pr-4">
                    <p className="text-xs text-red-400 font-bold uppercase mb-2">Rota Anterior (Descartada)</p>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-gray-300 font-mono text-sm">{decision.sourceLink}</span>
                    </div>
                    
                    <div className="bg-red-900/10 border border-red-900/30 p-3 rounded space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Latência</span>
                            <span className="text-red-400 font-bold font-mono">{decision.metricsBefore.latency}ms</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Saltos AS-Path</span>
                            <span className="text-red-400 font-bold font-mono">{decision.metricsBefore.hopCount} Hops</span>
                        </div>
                    </div>
                </div>

                {/* Nova Rota */}
                <div className="pl-2">
                    <p className="text-xs text-neon-blue font-bold uppercase mb-2">Nova Rota (Selecionada pela IA)</p>
                    <div className="flex items-center gap-2 mb-3">
                         <span className="text-white font-mono text-sm">{decision.targetLink}</span>
                    </div>

                    <div className="bg-blue-900/10 border border-blue-900/30 p-3 rounded space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Latência</span>
                            <span className="text-neon-blue font-bold font-mono">{decision.metricsAfter.latency}ms</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-400">Saltos AS-Path</span>
                            <span className="text-neon-blue font-bold font-mono">{decision.metricsAfter.hopCount} Hops (Direto)</span>
                        </div>
                    </div>
                </div>

             </div>
          </div>

          {/* Section 3: Passo a Passo Técnico (Huawei VRP) */}
          <div>
              <h3 className="text-sm font-mono font-bold text-gray-300 flex items-center gap-2 mb-3">
                <FileCode size={14} className="text-gray-500"/> 
                Execução Automática (Huawei VRP Syntax)
              </h3>
              
              <div className="bg-[#050505] border border-gray-800 rounded-lg overflow-hidden font-mono text-xs shadow-2xl">
                 {/* Terminal Header */}
                 <div className="bg-gray-900 px-4 py-2 flex items-center justify-between border-b border-gray-800">
                    <span className="text-gray-400">root@titan-bgp-controller:~# ssh admin@192.168.10.1</span>
                    <div className="flex gap-1.5">
                       <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                    </div>
                 </div>
                 
                 {/* Terminal Body */}
                 <div className="p-4 text-gray-300 space-y-1">
                    <div className="text-gray-500 mb-2"># Conectado ao Huawei NE-8000. Iniciando transação...</div>
                    <pre className="text-neon-blue whitespace-pre-wrap leading-relaxed">
{decision.bgpCommand}
                    </pre>
                    <div className="flex items-center gap-2 mt-4 text-gray-500">
                       <CheckCircle size={12} className="text-neon-blue"/>
                       <span>Configuration committed successfully.</span>
                    </div>
                    <div className="animate-pulse text-neon-blue mt-1">_</div>
                 </div>
              </div>
          </div>

        </div>
        
        {/* Footer */}
        <div className="sticky bottom-0 bg-[#0a0a0f] border-t border-cyber-border p-4 flex justify-between items-center z-10">
          <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
             <Activity size={12} className="text-neon-blue animate-pulse"/>
             Sessão BGP Ativa • Next-hop Reachable
          </div>
          <button onClick={onClose} className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded text-xs font-bold text-white transition-colors border border-white/10">
            FECHAR VISUALIZAÇÃO
          </button>
        </div>

      </div>
    </div>
  );
};

export default BGPAnalysisModal;
