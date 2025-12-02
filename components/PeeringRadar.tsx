
import React from 'react';
import { PeeringOpportunity } from '../types';
import { Network, Globe, ArrowUpRight, Clock, Briefcase } from 'lucide-react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, Cell, ReferenceLine } from 'recharts';

interface Props {
  opportunities: PeeringOpportunity[];
}

const PeeringRadar: React.FC<Props> = ({ opportunities }) => {
  return (
    <div className="h-full flex flex-col gap-4">
      <div className="bg-cyber-gray border border-cyber-border rounded-lg p-6 flex-none">
        <div className="flex justify-between items-start">
            <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Network className="text-neon-purple" /> Peering Intelligence
                </h2>
                <p className="text-sm text-gray-400 font-mono mt-1">Análise de fluxo NetFlow x PeeringDB para Eficiência Operacional</p>
            </div>
            <div className="text-right">
                <p className="text-xs text-gray-500 uppercase">Tempo de Engenharia Economizado (Est.)</p>
                <p className="text-2xl font-mono text-neon-green font-bold">40h / Mês</p>
            </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
         {/* Chart Area */}
         <div className="col-span-8 bg-cyber-gray border border-cyber-border rounded-lg p-4 flex flex-col">
            <h3 className="text-sm font-mono font-bold text-gray-300 mb-4 flex items-center gap-2">
                <Globe size={14} /> Matriz de Complexidade (Tráfego x Horas Salvas)
            </h3>
            <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <XAxis type="number" dataKey="currentTraffic" name="Tráfego Atual" unit="Gbps" stroke="#4b5563" tick={{fill: '#9ca3af', fontSize: 10}} label={{ value: 'Volume de Tráfego (Gbps)', position: 'insideBottomRight', offset: -5, fill: '#6b7280', fontSize: 10 }} />
                        <YAxis type="number" dataKey="engineeringHoursSaved" name="Horas Economizadas" unit="h" stroke="#4b5563" tick={{fill: '#9ca3af', fontSize: 10}} label={{ value: 'Horas de Eng. Economizadas', angle: -90, position: 'insideLeft', fill: '#6b7280', fontSize: 10 }}/>
                        <ZAxis type="number" dataKey="winLatency" range={[60, 400]} name="Ganho Latência" unit="ms" />
                        <Tooltip 
                            cursor={{ strokeDasharray: '3 3' }}
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                const data = payload[0].payload;
                                return (
                                    <div className="bg-cyber-black border border-neon-purple p-3 rounded shadow-xl text-xs font-mono">
                                    <p className="font-bold text-white mb-1">{data.name} (AS{data.asn})</p>
                                    <p className="text-neon-green">Tempo Salvo: {data.engineeringHoursSaved}h</p>
                                    <p className="text-blue-400">Tráfego: {data.currentTraffic} Gbps</p>
                                    <p className="text-amber-400">Latência ganha: {data.winLatency}ms</p>
                                    <p className="text-gray-500 mt-1">Rota atual: {data.currentPath}</p>
                                    </div>
                                );
                                }
                                return null;
                            }}
                        />
                         <ReferenceLine y={10} stroke="red" strokeDasharray="3 3" label={{ value: 'Alta Complexidade', fill: 'red', fontSize: 10 }} />
                        <Scatter name="ASNs" data={opportunities} fill="#8884d8">
                            {opportunities.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#7c3aed' : '#2563eb'} />
                            ))}
                        </Scatter>
                    </ScatterChart>
                </ResponsiveContainer>
            </div>
         </div>

         {/* Recommendations List */}
         <div className="col-span-4 flex flex-col gap-3 overflow-y-auto">
             {opportunities.map((opp) => (
                 <div key={opp.asn} className="bg-black/40 border border-cyber-border rounded-lg p-4 hover:border-neon-green transition-colors group">
                     <div className="flex justify-between items-start mb-2">
                         <div>
                            <span className="text-[10px] bg-neon-purple/20 text-neon-purple px-1.5 py-0.5 rounded border border-neon-purple/30">AS{opp.asn}</span>
                            <h4 className="font-bold text-white text-sm mt-1">{opp.name}</h4>
                         </div>
                         <button className="text-gray-500 hover:text-white transition-colors">
                             <ArrowUpRight size={16} />
                         </button>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-2 text-xs font-mono text-gray-400 mb-3">
                         <div>
                             <p className="text-[10px] uppercase opacity-60">Tráfego Atual</p>
                             <p className="text-white">{opp.currentTraffic} Gbps</p>
                         </div>
                         <div>
                             <p className="text-[10px] uppercase opacity-60">Via (Rota Ruim)</p>
                             <p className="text-neon-red truncate">{opp.currentPath}</p>
                         </div>
                     </div>

                     <div className="bg-neon-green/5 border border-neon-green/20 rounded p-2 mb-2">
                         <div className="flex items-center gap-2 text-neon-green font-bold text-sm">
                             <Briefcase size={14} /> {opp.engineeringHoursSaved}h Trabalho
                         </div>
                         <p className="text-[10px] text-gray-500 mt-1">Economia de tempo em negociação e setup BGP.</p>
                     </div>

                     <div className="text-[10px] text-gray-500">
                         <span className="uppercase opacity-60">PTTs Comuns:</span>
                         <div className="flex flex-wrap gap-1 mt-1">
                             {opp.commonIX.map(ix => (
                                 <span key={ix} className="bg-gray-800 px-1.5 py-0.5 rounded text-gray-300">{ix}</span>
                             ))}
                         </div>
                     </div>
                 </div>
             ))}
         </div>
      </div>
    </div>
  );
};

export default PeeringRadar;
