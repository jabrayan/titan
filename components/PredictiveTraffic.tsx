
import React from 'react';
import { TrafficPrediction } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from 'recharts';
import { BrainCircuit, AlertTriangle } from 'lucide-react';

interface Props {
  predictions: TrafficPrediction[];
}

const PredictiveTraffic: React.FC<Props> = ({ predictions }) => {
  return (
    <div className="h-full flex flex-col gap-6">
       <div className="bg-cyber-gray border border-cyber-border rounded-lg p-6 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
               <BrainCircuit className="text-neon-blue" /> Predição de Capacidade (24h)
            </h2>
            <p className="text-sm text-gray-400 font-mono mt-1">
               Titan IA analisando séries temporais para antecipar saturação.
            </p>
          </div>
          <div className="flex items-center gap-3 bg-neon-amber/10 border border-neon-amber/30 px-4 py-2 rounded text-neon-amber text-xs font-mono">
             <AlertTriangle size={16} />
             <span>Alerta: Saturação prevista para o link PTT-SP (Pix) em 2 horas.</span>
          </div>
       </div>

       <div className="flex-1 bg-cyber-gray border border-cyber-border rounded-lg p-4 relative overflow-hidden">
          <div className="absolute top-4 right-4 z-10 flex gap-4 text-xs font-mono">
             <span className="flex items-center gap-2 text-white"><div className="w-3 h-0.5 bg-blue-500"></div> Real</span>
             <span className="flex items-center gap-2 text-neon-purple"><div className="w-3 h-0.5 bg-purple-500 border-dashed border-t"></div> IA Predição</span>
          </div>

          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={predictions} margin={{ top: 20, right: 30, left: 20, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
              <XAxis dataKey="time" stroke="#6b7280" tick={{fontSize: 12}} />
              <YAxis unit="%" stroke="#6b7280" domain={[0, 120]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', borderColor: '#374151', color: '#fff' }}
                itemStyle={{ fontSize: '12px' }}
              />
              <ReferenceArea y1={90} y2={120} fill="rgba(239, 68, 68, 0.1)" strokeOpacity={0.3} />
              
              <Line type="monotone" dataKey="currentUsage" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 6 }} name="Uso Atual (%)" />
              <Line type="monotone" dataKey="predictedUsage" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Predição IA (%)" />
            </LineChart>
          </ResponsiveContainer>
       </div>

       <div className="grid grid-cols-3 gap-4">
          <div className="bg-black/40 border border-cyber-border p-4 rounded-lg">
             <p className="text-gray-500 text-xs uppercase font-mono mb-1">Pico Previsto</p>
             <p className="text-xl font-bold text-white">108% <span className="text-xs text-neon-red font-normal">(Saturação)</span></p>
          </div>
          <div className="bg-black/40 border border-cyber-border p-4 rounded-lg">
             <p className="text-gray-500 text-xs uppercase font-mono mb-1">Horário Crítico</p>
             <p className="text-xl font-bold text-white">20:30 - 21:00</p>
          </div>
          <div className="bg-black/40 border border-cyber-border p-4 rounded-lg">
             <p className="text-gray-500 text-xs uppercase font-mono mb-1">Ação Recomendada pela IA</p>
             <p className="text-sm font-bold text-neon-green">Ativar Pré-Roteamento para Link Reserva (V.tal)</p>
          </div>
       </div>
    </div>
  );
};

export default PredictiveTraffic;
