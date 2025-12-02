
import React, { useState, useMemo } from 'react';
import { RouterNode, NetworkLink, RouterStatus } from '../types';
import { Share2, Server, Globe, Activity, Filter, Check, Layers } from 'lucide-react';

interface Props {
  nodes: RouterNode[];
  links: NetworkLink[];
}

const TopologyMap: React.FC<Props> = ({ nodes, links }) => {
  // State for Filters
  const [statusFilter, setStatusFilter] = useState<RouterStatus[]>([
    RouterStatus.OPTIMAL, 
    RouterStatus.WARNING, 
    RouterStatus.CRITICAL, 
    RouterStatus.MAINTENANCE
  ]);

  const [typeFilter, setTypeFilter] = useState<string[]>(['CORE', 'TRANSIT', 'IX']);

  // Toggle helpers
  const toggleStatus = (status: RouterStatus) => {
    setStatusFilter(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  const toggleType = (type: string) => {
    setTypeFilter(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  // Filter Logic
  const filteredNodes = useMemo(() => {
    return nodes.filter(n => statusFilter.includes(n.status) && typeFilter.includes(n.type));
  }, [nodes, statusFilter, typeFilter]);

  const filteredLinks = useMemo(() => {
    const nodeIds = new Set(filteredNodes.map(n => n.id));
    return links.filter(l => nodeIds.has(l.source) && nodeIds.has(l.target));
  }, [links, filteredNodes]);

  // Color & Visual Helpers
  const getStatusColor = (status: RouterStatus) => {
    switch(status) {
      case RouterStatus.OPTIMAL: return '#4ade80'; // neon-green
      case RouterStatus.WARNING: return '#f59e0b'; // neon-amber
      case RouterStatus.CRITICAL: return '#ef4444'; // neon-red
      case RouterStatus.MAINTENANCE: return '#60a5fa'; // blue-400
      default: return '#9ca3af';
    }
  };

  const getNodeIcon = (type: string) => {
    switch(type) {
      case 'CORE': return <Server size={16} className="text-white" />;
      case 'TRANSIT': return <Globe size={16} className="text-white" />;
      case 'IX': return <Activity size={16} className="text-white" />;
      default: return <Server size={16} />;
    }
  };

  // Calculate Map Bounds for SVG ViewBox (Simple auto-fit or fixed)
  // Using fixed for mock data 800x600 based on mockNetworkService
  const viewBox = "0 0 800 600";

  return (
    <div className="h-full flex flex-col gap-4 relative">
      
      {/* Control Panel (Overlay) */}
      <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur border border-cyber-border rounded-lg p-4 w-64 shadow-2xl">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/10">
          <Filter size={16} className="text-neon-blue" />
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Filtros de Topologia</h3>
        </div>

        {/* Status Filters */}
        <div className="mb-4 space-y-2">
          <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Status do Nó</p>
          {[RouterStatus.OPTIMAL, RouterStatus.WARNING, RouterStatus.CRITICAL, RouterStatus.MAINTENANCE].map(status => (
            <button
              key={status}
              onClick={() => toggleStatus(status)}
              className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-xs transition-colors border ${
                statusFilter.includes(status) ? 'bg-white/5 border-white/10 text-gray-200' : 'bg-transparent border-transparent text-gray-600 opacity-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getStatusColor(status) }}></div>
                {status}
              </div>
              {statusFilter.includes(status) && <Check size={12} className="text-neon-blue"/>}
            </button>
          ))}
        </div>

        {/* Type Filters */}
        <div className="space-y-2">
          <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Tipo de Equipamento</p>
           {['CORE', 'TRANSIT', 'IX'].map(type => (
             <button
              key={type}
              onClick={() => toggleType(type)}
              className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-xs transition-colors border ${
                typeFilter.includes(type) ? 'bg-white/5 border-white/10 text-gray-200' : 'bg-transparent border-transparent text-gray-600 opacity-50'
              }`}
            >
               <div className="flex items-center gap-2">
                 <Layers size={12} />
                 {type}
               </div>
               {typeFilter.includes(type) && <Check size={12} className="text-neon-blue"/>}
            </button>
           ))}
        </div>
      </div>

      {/* Stats Summary (Top Right) */}
      <div className="absolute top-4 right-4 z-10 bg-black/80 backdrop-blur border border-cyber-border rounded-lg p-3 shadow-lg flex gap-4 text-xs font-mono">
        <div>
           <span className="text-gray-500 block text-[9px] uppercase">Nós Visíveis</span>
           <span className="text-white font-bold text-lg">{filteredNodes.length}</span>
        </div>
        <div className="border-l border-white/10 pl-4">
           <span className="text-gray-500 block text-[9px] uppercase">Links Ativos</span>
           <span className="text-neon-blue font-bold text-lg">{filteredLinks.length}</span>
        </div>
      </div>

      {/* SVG Map */}
      <div className="flex-1 bg-[#050508] rounded-lg border border-cyber-border relative overflow-hidden bg-[url('https://grainy-gradients.vercel.app/noise.svg')]">
        
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', 
               backgroundSize: '40px 40px' 
             }}>
        </div>

        <svg className="w-full h-full" viewBox={viewBox} preserveAspectRatio="xMidYMid meet">
           <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                 <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                 <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                 </feMerge>
              </filter>
           </defs>

           {/* Links */}
           {filteredLinks.map(link => {
              const source = nodes.find(n => n.id === link.source);
              const target = nodes.find(n => n.id === link.target);
              if (!source || !target) return null;

              return (
                <g key={link.id}>
                  <line 
                    x1={source.x} y1={source.y} 
                    x2={target.x} y2={target.y} 
                    stroke="#1f2937" 
                    strokeWidth="2"
                    strokeDasharray={link.status === 'warning' ? "5,5" : "0"}
                  />
                  {/* Traffic flow animation or usage indicator could go here */}
                  <circle cx={(source.x + target.x)/2} cy={(source.y + target.y)/2} r="2" fill="#3b82f6">
                     <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
                  </circle>
                </g>
              );
           })}

           {/* Nodes */}
           {filteredNodes.map(node => (
             <g key={node.id} transform={`translate(${node.x}, ${node.y})`} className="cursor-pointer hover:opacity-80 transition-opacity">
                
                {/* Status Ring Glow */}
                <circle r="22" fill="none" stroke={getStatusColor(node.status)} strokeWidth="2" opacity="0.3" filter="url(#glow)">
                   {node.status === RouterStatus.CRITICAL && <animate attributeName="r" values="22;28;22" dur="1.5s" repeatCount="indefinite"/>}
                   {node.status === RouterStatus.CRITICAL && <animate attributeName="opacity" values="0.3;0;0.3" dur="1.5s" repeatCount="indefinite"/>}
                </circle>

                {/* Main Circle */}
                <circle r="18" fill="#0f1115" stroke={getStatusColor(node.status)} strokeWidth="2" />

                {/* Label */}
                <text y="35" textAnchor="middle" fill="#9ca3af" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  {node.name}
                </text>
                 <text y="46" textAnchor="middle" fill="#4b5563" fontSize="8" fontFamily="monospace">
                  {node.ip}
                </text>

                {/* Icon Wrapper (ForeignObject needed for Lucide icons inside SVG usually, but mapped simply here or rendered as React overlay) */}
                {/* For pure SVG simplicity, we'll draw a symbol or use foreignObject. Using foreignObject for React Icons. */}
                <foreignObject x="-8" y="-8" width="16" height="16">
                  <div className="flex items-center justify-center w-full h-full">
                     {getNodeIcon(node.type)}
                  </div>
                </foreignObject>

                {/* Visual Status Dot Indicator (Extra explicit as requested) */}
                <circle cx="14" cy="-14" r="4" fill={getStatusColor(node.status)} stroke="#000" strokeWidth="1" />

             </g>
           ))}
        </svg>

        {/* Legend / Key */}
        <div className="absolute bottom-4 left-4 flex gap-4 text-[10px] text-gray-500 font-mono bg-black/60 p-2 rounded backdrop-blur">
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-neon-green"></div> Optimal</div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-neon-amber"></div> Warning</div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-neon-red"></div> Critical</div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-400"></div> Maint.</div>
        </div>

      </div>
    </div>
  );
};

export default TopologyMap;
