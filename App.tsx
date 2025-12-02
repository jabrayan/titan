import React, { useState, useEffect } from 'react';
import { 
  Terminal,
  Activity,
  ToggleLeft,
  ToggleRight,
  Brain,
  Network,
  TrendingUp,
  GitCommit,
  ShieldCheck,
  Maximize2,
  Minimize2,
  BarChart2,
  Layers,
  Palette,
  Ticket,
  User as UserIcon,
  LogOut,
  Zap,
  Users,
  Share2
} from 'lucide-react';
import MetricsChart from './components/MetricsChart';
import TrafficEngineering from './components/TrafficEngineering';
import AIDecisionEngine from './components/AIDecisionEngine';
import PeeringRadar from './components/PeeringRadar';
import PredictiveTraffic from './components/PredictiveTraffic';
import QualityGuard from './components/QualityGuard';
import BGPAnalysisModal from './components/BGPAnalysisModal';
import NetworkAnalytics from './components/NetworkAnalytics';
import TitanNocDashboard from './components/TitanNocDashboard';
import TicketingSystem from './components/TicketingSystem';
import RealTimeRoutes from './components/RealTimeRoutes';
import UserManagement from './components/UserManagement';
import TopologyMap from './components/TopologyMap';

import { 
  AIDecision, 
  ViewState, 
  SystemLog,
  PeeringOpportunity,
  TrafficPrediction,
  LinkSLA,
  User,
  UserRole,
  Ticket as TicketType,
  RouterNode,
  NetworkLink
} from './types';
import { 
  generateDecision, 
  generateLog, 
  generatePeeringOpportunities, 
  generatePredictions,
  generateSLAStats,
  generateTickets,
  generateNodes,
  generateLinks,
  MOCK_USERS
} from './services/mockNetworkService';

const App: React.FC = () => {
  // State for Users List (Initial mock + dynamic adds)
  const [usersList, setUsersList] = useState<User[]>(MOCK_USERS);
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[0]); 
  
  const [viewState, setViewState] = useState<ViewState>(ViewState.DASHBOARD);
  
  const [decisions, setDecisions] = useState<AIDecision[]>([]);
  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [metricsHistory, setMetricsHistory] = useState<{time: string, latency: number, throughput: number, packetLoss: number}[]>([]);
  const [peeringOpps, setPeeringOpps] = useState<PeeringOpportunity[]>([]);
  const [predictions, setPredictions] = useState<TrafficPrediction[]>([]);
  const [slaStats, setSlaStats] = useState<LinkSLA[]>([]);
  const [nodes, setNodes] = useState<RouterNode[]>([]);
  const [links, setLinks] = useState<NetworkLink[]>([]);
  
  const [selectedDecision, setSelectedDecision] = useState<AIDecision | null>(null);

  const [isSimulationRunning, setIsSimulationRunning] = useState(true);
  const [autoMode, setAutoMode] = useState(true);
  const [isTvMode, setIsTvMode] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<'CYBER' | 'DEEP_BLUE'>('CYBER');

  // Initialize Data
  useEffect(() => {
    setPeeringOpps(generatePeeringOpportunities());
    setPredictions(generatePredictions());
    setSlaStats(generateSLAStats());
    setTickets(generateTickets());
    setNodes(generateNodes());
    setLinks(generateLinks());
  }, []);

  // Simulation Loop
  useEffect(() => {
    if (!isSimulationRunning) return;

    const interval = setInterval(() => {
      // 1. Update Metrics History
      setMetricsHistory(prev => {
        const now = new Date();
        const newPoint = {
          time: now.toLocaleTimeString('pt-BR', { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' }),
          latency: 10 + (Math.random() * 5),
          throughput: 120 + (Math.random() * 10),
          packetLoss: Math.random() > 0.98 ? Math.random() * 0.5 : 0
        };
        const newData = [...prev, newPoint];
        if (newData.length > 30) newData.shift();
        return newData;
      });

      // Update SLA Stats randomly
      if (Math.random() > 0.5) {
         setSlaStats(generateSLAStats());
      }

      // 2. Generate Decisions
      if (Math.random() > 0.6) {
        const newDecision = generateDecision(false);
        newDecision.status = autoMode ? 'APLICADO' : 'PENDENTE';
        setDecisions(prev => [newDecision, ...prev].slice(0, 100)); // Keep more history for list view
        
        const logMsg = autoMode 
          ? `Engenharia (${newDecision.protocol}): ${newDecision.targetPrefix} redirecionado via ${newDecision.targetLink}`
          : `Engenharia: Sugestão de otimização para ${newDecision.targetPrefix}`;

        setLogs(prev => [{
           id: Math.random().toString(),
           timestamp: new Date().toISOString(),
           level: (autoMode ? 'SUCCESS' : 'WARN') as SystemLog['level'],
           module: 'TITAN_IA_PREDICT' as SystemLog['module'],
           message: logMsg
        }, ...prev].slice(0,50));
      }

      // 3. Random System Logs
      if (Math.random() > 0.4) {
        setLogs(prev => [generateLog(), ...prev].slice(0, 50));
      }

    }, 2000);

    return () => clearInterval(interval);
  }, [isSimulationRunning, autoMode]);

  const handleRollback = (id: string) => {
    setDecisions(prev => prev.map(d => 
      d.id === id ? { ...d, status: 'REVERTIDO', reason: 'Reversão manual iniciada pelo engenheiro.' } : d
    ));
  };

  const handleManualAction = (id: string, action: 'APPROVE' | 'REJECT') => {
      setDecisions(prev => prev.map(d => {
          if (d.id !== id) return d;
          return {
              ...d,
              status: action === 'APPROVE' ? 'APLICADO' : 'REJEITADO'
          }
      }));
  };

  const handleCloseAnalysis = () => {
    setSelectedDecision(null);
  };

  // Ticket Management
  const handleAddTicket = (newTicket: TicketType) => {
      setTickets(prev => [newTicket, ...prev]);
  };

  const handleUpdateTicket = (id: string, updates: Partial<TicketType>) => {
      setTickets(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };
  
  // User Management
  const handleAddUser = (newUser: User) => {
     setUsersList(prev => [...prev, newUser]);
  };

  const logStrings = logs.map(l => `[${l.module}] ${l.message}`);

  // Theme Config
  const themes = {
    CYBER: {
       wrapper: 'bg-[#02020a] text-blue-100',
       sidebar: 'bg-[#050510] border-blue-900/20',
       header: 'bg-[#050510]/90 border-blue-900/20',
       accent: 'text-blue-500',
       highlight: 'text-neon-blue',
       buttonActive: 'bg-blue-600/10 text-blue-400 border-blue-500/30',
       buttonInactive: 'text-gray-500 hover:bg-white/5',
    },
    DEEP_BLUE: {
       wrapper: 'bg-[#000510] text-gray-200',
       sidebar: 'bg-[#000814] border-blue-800/20',
       header: 'bg-[#000814]/90 border-blue-800/20',
       accent: 'text-cyan-400',
       highlight: 'text-cyan-300',
       buttonActive: 'bg-cyan-900/20 text-cyan-300 border-cyan-500/30',
       buttonInactive: 'text-gray-500 hover:bg-white/5',
    }
  };

  const themeClasses = themes[currentTheme];

  // Role Based View Filtering
  const canAccess = (view: ViewState) => {
     if (currentUser.role === UserRole.ADMIN) return true;
     if (view === ViewState.USERS) return false;
     if (currentUser.role === UserRole.VIEWER && (view === ViewState.DASHBOARD || view === ViewState.REAL_TIME)) return true;
     if (currentUser.role === UserRole.NOC_LEVEL_1 && (view === ViewState.DASHBOARD || view === ViewState.TICKETS || view === ViewState.QUALITY_GUARD)) return true;
     // Add more rules as needed
     return true; 
  };

  return (
    <div className={`flex h-screen font-sans overflow-hidden transition-colors duration-500 ${themeClasses.wrapper}`}>
      
      {/* Sidebar - Hidden in TV Mode */}
      <aside className={`w-72 border-r flex flex-col z-20 shadow-2xl transition-all duration-300 ${themeClasses.sidebar} ${isTvMode ? '-ml-72' : 'ml-0'}`}>
        <div className="p-6 border-b border-inherit bg-black/20">
          <h1 className={`text-2xl font-bold font-mono tracking-tighter flex items-center gap-2 ${themeClasses.accent}`}>
            <Terminal size={32} />
            NOC<span className="text-white">TITAN</span>
          </h1>
          <div className="mt-4 flex flex-col gap-1">
             <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wide">Rede inteligente, decisões automáticas</p>
             <p className={`text-xs font-bold tracking-widest ${themeClasses.highlight}`}>O NOC QUE NUNCA DORME.</p>
          </div>
        </div>

        {/* User Context */}
        <div className="px-4 py-3 bg-white/5 border-b border-white/5 flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${currentUser.role === UserRole.ADMIN ? 'bg-neon-red text-white' : 'bg-blue-600 text-white'}`}>
                {currentUser.avatar}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
                <p className="text-[10px] text-gray-500 truncate">{currentUser.role.replace('_', ' ')}</p>
            </div>
            <button className="text-gray-500 hover:text-white" title="Trocar Usuário (Demo)" onClick={() => {
                const nextIdx = (usersList.indexOf(currentUser) + 1) % usersList.length;
                setCurrentUser(usersList[nextIdx] || usersList[0]);
            }}>
                <LogOut size={14} />
            </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          
          <button 
             onClick={() => setViewState(ViewState.DASHBOARD)}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.DASHBOARD ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <Layers size={18} /> Titan NOC
          </button>

          <button 
             onClick={() => setViewState(ViewState.REAL_TIME)}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.REAL_TIME ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <Zap size={18} /> Monitoramento Real-Time
          </button>
          
          <button 
             onClick={() => setViewState(ViewState.TICKETS)}
             className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.TICKETS ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <div className="flex items-center gap-3"><Ticket size={18} /> Guardian Tickets</div>
            <span className="text-[10px] bg-neon-red text-white px-1.5 rounded">{tickets.filter(t => t.status === 'OPEN').length}</span>
          </button>
          
          {currentUser.role === UserRole.ADMIN && (
             <button 
                onClick={() => setViewState(ViewState.USERS)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.USERS ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
             >
                <Users size={18} /> Gestão de Usuários
             </button>
          )}

          <div className="pt-4 pb-2">
             <span className="px-4 text-[10px] font-bold text-gray-500 uppercase">Monitoramento & Análise</span>
          </div>
          
           <button 
             onClick={() => setViewState(ViewState.TOPOLOGY)}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.TOPOLOGY ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <Share2 size={18} /> Topologia de Rede
          </button>

          <button 
             onClick={() => setViewState(ViewState.NETWORK_ANALYTICS)}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.NETWORK_ANALYTICS ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <BarChart2 size={18} /> Análise de Redes
          </button>

          <button 
            onClick={() => setViewState(ViewState.QUALITY_GUARD)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.QUALITY_GUARD ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <ShieldCheck size={18} /> Quality Guard (SLA)
          </button>

          <div className="pt-4 pb-2">
             <span className="px-4 text-[10px] font-bold text-gray-500 uppercase">Engenharia & IA</span>
          </div>

          <button 
            onClick={() => setViewState(ViewState.PEERING)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.PEERING ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <Network size={18} /> Peering Intelligence
          </button>
          
          <button 
             onClick={() => setViewState(ViewState.TRAFFIC_ENG)}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${viewState === ViewState.TRAFFIC_ENG ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <GitCommit size={18} /> Orquestração de Rotas
          </button>

          <button 
             onClick={() => setViewState(ViewState.TITAN_IA)}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group ${viewState === ViewState.TITAN_IA ? themeClasses.buttonActive : themeClasses.buttonInactive}`}
          >
            <Brain size={18} /> 
            Titan IA (Modelos)
          </button>
        </nav>

        <div className="p-4 border-t border-inherit bg-black/20 space-y-4">
            
            {/* Theme Selector */}
            <div className="flex items-center justify-between px-2">
               <span className="text-xs font-mono uppercase opacity-50 flex items-center gap-2"><Palette size={12}/> TEMA VISUAL</span>
               <div className="flex bg-black rounded p-0.5 border border-white/10">
                  <button 
                    onClick={() => setCurrentTheme('CYBER')}
                    className={`w-4 h-4 rounded-sm ${currentTheme === 'CYBER' ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'}`}
                    title="Cyber Black"
                  ></button>
                  <button 
                    onClick={() => setCurrentTheme('DEEP_BLUE')}
                    className={`w-4 h-4 rounded-sm ${currentTheme === 'DEEP_BLUE' ? 'bg-cyan-600' : 'bg-gray-800 hover:bg-gray-700'}`}
                    title="Deep Blue"
                  ></button>
               </div>
            </div>

            <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase opacity-70">Modo Autônomo</span>
                  <button onClick={() => setAutoMode(!autoMode)} className={`${themeClasses.accent} hover:opacity-80 transition-colors`}>
                      {autoMode ? <ToggleRight size={24} /> : <ToggleLeft size={24} className="text-gray-500"/>}
                  </button>
            </div>
             <button 
                onClick={() => setIsSimulationRunning(!isSimulationRunning)}
                className={`w-full flex items-center justify-center gap-2 border text-xs py-2 rounded transition-colors ${
                    isSimulationRunning ? themeClasses.buttonActive : 'border-red-900/30 text-red-500'
                }`}
              >
                <Activity size={14} /> {isSimulationRunning ? 'TITAN ONLINE' : 'SYSTEM OFFLINE'}
              </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Header */}
        <header className={`h-16 border-b flex items-center justify-between px-6 backdrop-blur z-10 ${themeClasses.header}`}>
          <div className="flex items-center gap-4">
             {isTvMode && (
               <div className="flex items-center gap-2 font-mono font-bold text-xl mr-4">
                  <Terminal size={24} className={themeClasses.accent} />
                  NOCTITAN
               </div>
             )}
            <h2 className="text-lg font-bold flex items-center gap-2 font-mono uppercase">
              {viewState === ViewState.DASHBOARD && 'Central de Comando Unificada'}
              {viewState === ViewState.REAL_TIME && 'Real-Time Routing Events (FIB Updates)'}
              {viewState === ViewState.TICKETS && 'Guardian ISP Ticketing System'}
              {viewState === ViewState.USERS && 'Gestão de Acesso e Usuários'}
              {viewState === ViewState.NETWORK_ANALYTICS && 'Análise de Redes & Protocolos'}
              {viewState === ViewState.TOPOLOGY && 'Topologia Física e Lógica'}
              {viewState === ViewState.TRAFFIC_ENG && 'Otimização de Tempo e Qualidade'}
              {viewState === ViewState.TITAN_IA && 'Debug do Modelo Titan IA'}
              {viewState === ViewState.PEERING && 'Análise de Oportunidades de Peering'}
              {viewState === ViewState.QUALITY_GUARD && 'Monitoramento de SLA & Link Quality'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <button 
                onClick={() => setIsTvMode(!isTvMode)}
                className={`flex items-center gap-2 text-xs font-mono font-bold px-3 py-1 rounded border transition-colors ${isTvMode ? 'bg-white text-black border-white' : 'border-gray-700 text-gray-400 hover:text-white'}`}
             >
                {isTvMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                {isTvMode ? 'SAIR MODO TV' : 'MODO TV'}
             </button>

             <div className="flex items-center gap-2 text-xs font-mono border px-3 py-1 rounded border-blue-900 text-blue-300">
                <span>HUAWEI NE:</span>
                <span className="font-bold flex items-center gap-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                   CONNECTED
                </span>
             </div>
          </div>
        </header>

        {/* Views */}
        <div className="flex-1 overflow-y-auto p-6 relative">
          
          {viewState === ViewState.DASHBOARD && (
             <TitanNocDashboard decisions={decisions} logs={logs} metrics={metricsHistory} slaStats={slaStats} />
          )}

          {viewState === ViewState.REAL_TIME && (
             <RealTimeRoutes decisions={decisions} />
          )}

          {viewState === ViewState.TICKETS && (
             <TicketingSystem 
                tickets={tickets} 
                currentUser={currentUser} 
                users={usersList} 
                onAddTicket={handleAddTicket}
                onUpdateTicket={handleUpdateTicket}
             />
          )}

          {viewState === ViewState.USERS && (
             <UserManagement users={usersList} onAddUser={handleAddUser} />
          )}
          
          {viewState === ViewState.TOPOLOGY && (
             <TopologyMap nodes={nodes} links={links} />
          )}

          {viewState === ViewState.TITAN_IA && (
             <AIDecisionEngine decisions={decisions} simulationLogs={logStrings} />
          )}

          {viewState === ViewState.TRAFFIC_ENG && (
              <TrafficEngineering decisions={decisions} onAction={handleManualAction} autoMode={autoMode} />
          )}

          {viewState === ViewState.QUALITY_GUARD && (
              <QualityGuard slaStats={slaStats} />
          )}

          {viewState === ViewState.PEERING && (
              <PeeringRadar opportunities={peeringOpps} />
          )}

          {viewState === ViewState.PREDICTION && (
              <PredictiveTraffic predictions={predictions} />
          )}

          {viewState === ViewState.NETWORK_ANALYTICS && (
              <NetworkAnalytics />
          )}
        </div>

        {/* Modal Overlay */}
        {selectedDecision && (
           <BGPAnalysisModal 
             decision={selectedDecision} 
             onClose={handleCloseAnalysis}
           />
        )}

      </main>

    </div>
  );
};

export default App;