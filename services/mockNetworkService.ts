

import { RouterNode, NetworkLink, AIDecision, SystemLog, RouterStatus, PeeringOpportunity, TrafficPrediction, LinkSLA, User, UserRole, Ticket } from '../types';

// Mock Users
export const MOCK_USERS: User[] = [
    { id: 'u1', name: 'Carlos Admin', role: UserRole.ADMIN, avatar: 'CA', permissions: ['ALL'] },
    { id: 'u2', name: 'João NOC L1', role: UserRole.NOC_LEVEL_1, avatar: 'JN', permissions: ['VIEW_DASHBOARD', 'VIEW_TICKETS'] },
    { id: 'u3', name: 'Maria Eng.', role: UserRole.ENGINEER, avatar: 'ME', permissions: ['ALL', 'APPROVE_CHANGES'] },
];

export const generateTickets = (): Ticket[] => {
    return [
        {
            id: 'TKT-2024-8842',
            title: 'Alta latência detectada para prefixos AWS (us-east)',
            description: 'Titan IA detectou aumento de 45ms na rota via Cogent IPv4. Rota alternativa via Seabone apresenta instabilidade.',
            status: 'IN_PROGRESS',
            priority: 'HIGH',
            category: 'LATENCY',
            relatedAsn: 'AS16509',
            relatedPrefix: '52.95.110.0/24',
            protocol: 'IPv4',
            assignedTo: 'u3',
            createdBy: 'SYSTEM',
            createdAt: Date.now() - 3600000,
            updatedAt: Date.now() - 1800000,
            comments: [
                { id: 'c1', userId: 'SYSTEM', userName: 'Titan IA', text: 'Ticket aberto automaticamente após violação de SLA > 15min.', timestamp: Date.now() - 3600000, isSystemLog: true },
                { id: 'c2', userId: 'u3', userName: 'Maria Eng.', text: 'Investigando perda de pacotes no hop 4 da Cogent.', timestamp: Date.now() - 1800000, isSystemLog: false }
            ]
        },
        {
            id: 'TKT-2024-8845',
            title: 'Flap de rotas IPv6 no PTT-SP',
            description: 'Sessão BGP com Route Server IPv6 do PTT-SP oscilando.',
            status: 'OPEN',
            priority: 'MEDIUM',
            category: 'BGP_FLAP',
            relatedAsn: 'AS26162',
            protocol: 'IPv6',
            createdBy: 'u2',
            createdAt: Date.now() - 7200000,
            updatedAt: Date.now() - 7200000,
            comments: []
        }
    ];
};

// Configuração da Topologia NOCTITAN
const NODES_CONFIG = [
  { id: 'NE-8000-01', name: 'NOCTITAN-HUAWEI-CORE', pop: 'São Paulo (Equinix SP4)', type: 'CORE', x: 400, y: 300 },
  { id: 'TR-01', name: 'TRANSIT-A (Global)', pop: 'Upstream Tier-1', type: 'TRANSIT', x: 200, y: 100 },
  { id: 'TR-02', name: 'TRANSIT-B (Nacional)', pop: 'Upstream Regional', type: 'TRANSIT', x: 400, y: 50 },
  { id: 'TR-03', name: 'TRANSIT-C (LowLat)', pop: 'Upstream Low-Lat', type: 'TRANSIT', x: 600, y: 100 },
  { id: 'IX-01', name: 'PTT-SP-A (Pix)', pop: 'IX.br ATM', type: 'IX', x: 200, y: 500 },
  { id: 'IX-02', name: 'PTT-SP-B (K80)', pop: 'IX.br K80', type: 'IX', x: 600, y: 500 },
];

export const generateNodes = (): RouterNode[] => {
  return NODES_CONFIG.map(cfg => ({
    ...cfg,
    ip: `200.200.${Math.floor(Math.random() * 255)}.1`,
    status: RouterStatus.OPTIMAL,
    load: Math.floor(Math.random() * 40) + 20,
    latency: 1,
  })) as RouterNode[];
};

export const generateLinks = (): NetworkLink[] => {
  return [
    { 
      id: 'L1', source: 'NE-8000-01', target: 'TR-01', providerName: 'Transit Tier-1 (Cogent)', 
      capacity: 100, usage: 85, latency: 140, packetLoss: 0.01, stabilityTime: '12d 4h', status: 'warning'
    },
    { 
      id: 'L2', source: 'NE-8000-01', target: 'TR-02', providerName: 'Transit Nacional (V.tal)', 
      capacity: 40, usage: 20, latency: 15, packetLoss: 0, stabilityTime: '45d 2h', status: 'active'
    },
    { 
      id: 'L3', source: 'NE-8000-01', target: 'TR-03', providerName: 'Transit Gamer (Seabone)', 
      capacity: 20, usage: 12, latency: 110, packetLoss: 0, stabilityTime: '2d 1h', status: 'active'
    },
    { 
      id: 'L4', source: 'NE-8000-01', target: 'IX-01', providerName: 'PTT-SP (Pix)', 
      capacity: 200, usage: 140, latency: 4, packetLoss: 0.5, stabilityTime: '1d 5h', status: 'congested'
    },
    { 
      id: 'L5', source: 'NE-8000-01', target: 'IX-02', providerName: 'PTT-SP (K80)', 
      capacity: 200, usage: 90, latency: 5, packetLoss: 0, stabilityTime: '88d 10h', status: 'active'
    },
  ];
};

export const generateSLAStats = (): LinkSLA[] => {
  return [
    {
      id: 'SLA-01', providerName: 'Cogent (Tier-1)', interface: 'Hu0/0/0/1',
      v4: { latency: 138, jitter: 15.2, loss: 0.05, routesReceived: 850000 },
      v6: { latency: 142, jitter: 18.5, loss: 0.1, routesReceived: 180000 },
      qualityScore: 88,
      slaStatus: 'DEGRADED', aiAnalysis: 'Micro-bursts detectados IPv4. Jitter elevado para VoIP.'
    },
    {
      id: 'SLA-02', providerName: 'V.tal (Nacional)', interface: 'Hu0/0/0/2',
      v4: { latency: 12, jitter: 1.1, loss: 0.0, routesReceived: 45000 },
      v6: { latency: 12, jitter: 1.2, loss: 0.0, routesReceived: 12000 },
      qualityScore: 99,
      slaStatus: 'COMPLIANT', aiAnalysis: 'Performance estável Dual-Stack. Rota preferencial Gaming.'
    },
    {
      id: 'SLA-03', providerName: 'Seabone (LowLat)', interface: 'Hu0/0/0/3',
      v4: { latency: 108, jitter: 3.5, loss: 0.0, routesReceived: 120000 },
      v6: { latency: 110, jitter: 3.8, loss: 0.0, routesReceived: 45000 },
      qualityScore: 95,
      slaStatus: 'COMPLIANT', aiAnalysis: 'Dentro dos parâmetros de SLA contratados.'
    },
    {
      id: 'SLA-04', providerName: 'PTT-SP (Pix)', interface: 'Hu0/0/1/0',
      v4: { latency: 4, jitter: 12.0, loss: 0.8, routesReceived: 140000 },
      v6: { latency: 5, jitter: 2.0, loss: 0.0, routesReceived: 35000 },
      qualityScore: 72,
      slaStatus: 'VIOLATED', aiAnalysis: 'Saturação de porta afetando IPv4. IPv6 estável.'
    },
    {
      id: 'SLA-05', providerName: 'PTT-SP (K80)', interface: 'Hu0/0/1/1',
      v4: { latency: 4, jitter: 0.5, loss: 0.0, routesReceived: 150000 },
      v6: { latency: 4, jitter: 0.6, loss: 0.0, routesReceived: 40000 },
      qualityScore: 100,
      slaStatus: 'COMPLIANT', aiAnalysis: 'Excelente estabilidade. Candidato para offload do Pix.'
    }
  ];
};

export const generatePeeringOpportunities = (): PeeringOpportunity[] => {
  return [
    { asn: 13335, name: 'Cloudflare', currentTraffic: 12.5, currentPath: 'Transit Tier-1', engineeringHoursSaved: 12, commonIX: ['PTT-SP', 'PTT-RJ'], winLatency: 15 },
    { asn: 32934, name: 'Facebook', currentTraffic: 8.2, currentPath: 'Transit Nacional', engineeringHoursSaved: 6, commonIX: ['PTT-SP'], winLatency: 22 },
    { asn: 20940, name: 'Akamai', currentTraffic: 18.1, currentPath: 'Transit Tier-1', engineeringHoursSaved: 18, commonIX: ['PTT-SP', 'Equinix IX'], winLatency: 12 },
    { asn: 16509, name: 'Amazon (AWS)', currentTraffic: 5.5, currentPath: 'Transit Gamer', engineeringHoursSaved: 4, commonIX: ['PTT-SP'], winLatency: 45 },
  ];
};

export const generatePredictions = (): TrafficPrediction[] => {
  const predictions = [];
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const time = new Date(now.getTime() + i * 60 * 60 * 1000);
    const hour = time.getHours();
    const baseLoad = hour >= 19 && hour <= 23 ? 95 : 40;
    
    predictions.push({
      time: time.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}),
      linkName: 'PTT-SP (Pix)',
      currentUsage: baseLoad - 10,
      predictedUsage: baseLoad + (Math.random() * 15),
      capacity: 100, // %
      confidence: 0.95 - (i * 0.02)
    });
  }
  return predictions;
};

export const generateLog = (): SystemLog => {
  const modules = ['NETFLOW', 'TITAN_IA_PREDICT', 'BGP_SPEAKER', 'PEERING_DB', 'SLA_MONITOR'] as const;
  const msgs = [
    'Netflow: Detectado fluxo de 5Gbps IPv6 para AS13335 (Otimização Pendente)',
    'PeeringDB: AS13335 presente no PTT-SP, sugerindo automação de sessão',
    'Titan IA: Predição indica saturação do Link Cogent em 2h15m',
    'BGP: Rota otimizada para 8.8.8.8 via PTT-K80 (Latência: 3ms)',
    'Engineering: Ajuste automático de Local-Pref para saída de conteúdo 4k',
    'SLA: Jitter no link V.tal excedeu threshold de 15ms (Gaming Violation)',
    'SLA: Perda de pacotes normalizada em PTT-PIX após reroute'
  ];
  const levels = ['DEBUG', 'INFO', 'INFO', 'WARN', 'SUCCESS'];
  
  return {
    id: Math.random().toString(36).substr(2, 9),
    timestamp: new Date().toISOString(),
    module: modules[Math.floor(Math.random() * modules.length)],
    level: levels[Math.floor(Math.random() * levels.length)] as any,
    message: msgs[Math.floor(Math.random() * msgs.length)]
  };
};

// Helper para gerar comandos Huawei NE
const generateHuaweiCommand = (type: string, targetPrefix: string, community: string = '', nextHop: string = '', protocol: 'IPv4' | 'IPv6'): string => {
  const prefixName = `PFX_${targetPrefix.replace(/[^a-zA-Z0-9]/g, '_')}`;
  const policyName = `TITAN_POL_${Math.floor(Math.random() * 999)}`;
  const family = protocol === 'IPv6' ? 'ipv6-family' : 'ipv4-family';
  const prefixCmd = protocol === 'IPv6' ? 'ip ipv6-prefix' : 'ip ip-prefix';
  
  return `
# INICIANDO SESSÃO ${protocol} AUTOMATICA (NETCONF/SSH)
system-view

# 1. Definir Prefixo Alvo
${prefixCmd} ${prefixName} index 10 permit ${targetPrefix}

# 2. Criar Route-Policy para Manipulação
route-policy ${policyName} permit node 10
 if-match ${protocol === 'IPv6' ? 'ipv6 address prefix-list' : 'ip-prefix'} ${prefixName}
 ${type === 'LOCAL_PREF' ? 'apply local-preference 200' : ''}
 ${type === 'PREPEND' ? 'apply as-path 65000 65000 additive' : ''}
 ${type === 'COMMUNITY' ? `apply community ${community} additive` : ''}
 ${type === 'REROUTE' ? `apply ${protocol === 'IPv6' ? 'ipv6' : 'ip'}-address next-hop ${nextHop}` : ''}
quit

# 3. Aplicar ao Peer BGP (Commit)
bgp 65000
 ${family} unicast
  peer 2001:db8::1 route-policy ${policyName} export
 quit
quit
return
  `.trim();
};

export const generateDecision = (manualMode: boolean): AIDecision => {
  const protocols = ['IPv4', 'IPv6'];
  const chosenProtocol = protocols[Math.floor(Math.random() * protocols.length)] as 'IPv4' | 'IPv6';
  
  const scenarios = [
    {
      target: chosenProtocol === 'IPv4' ? '200.189.10.0/24 (Netflix)' : '2804:108::/32 (Netflix)',
      service: 'Streaming 4K',
      reason: `Alta Latência ${chosenProtocol}: Otimizado para PTT-SP para reduzir RTT.`,
      src: 'Transit Tier-1',
      dst: 'PTT-SP (Pix)',
      timeSaved: 30, // 30 min salvos
      metricsBefore: { latency: 145, jitter: 15, loss: 0, saturation: 85, hopCount: 8 },
      metricsAfter: { latency: 4, jitter: 2, loss: 0, saturation: 45, hopCount: 1 },
      type: 'LOCAL_PREF',
      cmdType: 'LOCAL_PREF'
    },
    {
      target: chosenProtocol === 'IPv4' ? '142.250.0.0/15 (Google)' : '2001:4860::/32 (Google)',
      service: 'Youtube/Search',
      reason: `Engenharia ${chosenProtocol}: Rota internacional instável. Redirecionando para Cache Local.`,
      src: 'Transit Nacional',
      dst: 'PTT-SP (K80)',
      timeSaved: 45, // 45 min salvos
      metricsBefore: { latency: 45, jitter: 12, loss: 2.0, saturation: 90, hopCount: 5 },
      metricsAfter: { latency: 5, jitter: 1, loss: 0, saturation: 40, hopCount: 1 },
      type: 'REROUTE',
      cmdType: 'REROUTE'
    },
    {
      target: chosenProtocol === 'IPv4' ? '104.16.0.0/12 (Riot Games)' : '2606:4700::/32 (Riot Games)',
      service: 'Gaming (Valorant)',
      reason: `Jitter Crítico ${chosenProtocol}: Movendo para link LowLat Dedicado.`,
      src: 'Transit Nacional',
      dst: 'Transit LowLat',
      timeSaved: 60, // 1h salva
      metricsBefore: { latency: 45, jitter: 25, loss: 1.5, saturation: 70, hopCount: 6 },
      metricsAfter: { latency: 38, jitter: 0.5, loss: 0, saturation: 50, hopCount: 4 },
      type: 'PREPEND',
      cmdType: 'PREPEND'
    }
  ];

  const s = scenarios[Math.floor(Math.random() * scenarios.length)];
  const huaweiCmd = generateHuaweiCommand(s.cmdType, s.target, '65000:100', '10.0.0.1', chosenProtocol);

  return {
    id: `DEC-${Math.floor(Math.random() * 10000)}`,
    timestamp: Date.now(),
    type: s.type as any,
    protocol: chosenProtocol,
    targetPrefix: s.target,
    affectedService: s.service,
    sourceLink: s.src,
    targetLink: s.dst,
    estimatedTimeSaved: s.timeSaved,
    metricsBefore: s.metricsBefore,
    metricsAfter: s.metricsAfter,
    bgpCommand: huaweiCmd,
    routerId: 'NE-8000-01',
    routerVendor: 'HUAWEI',
    reason: s.reason,
    aiModel: 'Titan IA Llama-3-70b-v3',
    confidence: 0.92 + (Math.random() * 0.07),
    status: manualMode ? 'PENDENTE' : 'APLICADO',
  };
};