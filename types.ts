

// User & Access Control Types
export enum UserRole {
  ADMIN = 'ADMINISTRATOR',
  NOC_LEVEL_1 = 'NOC_L1',
  NOC_LEVEL_2 = 'NOC_L2',
  ENGINEER = 'NET_ENG',
  VIEWER = 'VIEWER'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  permissions: string[];
}

// Ticketing System Types
export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'WAITING_VENDOR' | 'RESOLVED' | 'CLOSED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  category: 'ROUTE_ANOMALY' | 'LATENCY' | 'PACKET_LOSS' | 'BGP_FLAP' | 'HW_FAILURE';
  relatedAsn?: string;
  relatedPrefix?: string;
  protocol: 'IPv4' | 'IPv6' | 'BOTH';
  assignedTo?: string; // User ID
  createdBy: string; // User ID
  createdAt: number;
  updatedAt: number;
  comments: TicketComment[];
}

export interface TicketComment {
  id: string;
  userId: string;
  userName: string;
  text: string;
  timestamp: number;
  isSystemLog: boolean;
}

// Network Domain Types

export enum RouterStatus {
  OPTIMAL = 'OTIMO',
  WARNING = 'ALERTA',
  CRITICAL = 'CRITICO',
  MAINTENANCE = 'MANUTENCAO'
}

export interface RouterNode {
  id: string;
  name: string;
  pop: string;
  ip: string;
  status: RouterStatus;
  load: number; // 0-100%
  latency: number; // ms
  x: number; // For visualization
  y: number; // For visualization
  type: 'CORE' | 'TRANSIT' | 'IX';
}

export interface NetworkLink {
  id: string;
  source: string;
  target: string;
  providerName: string; // V.tal, Sparkle, PTT-SP, etc.
  capacity: number; // Gbps
  usage: number; // Gbps
  latency: number; // ms
  packetLoss: number; // %
  stabilityTime: string; // Ex: "4d 12h"
  status: 'active' | 'congested' | 'down' | 'warning';
}

export interface ProtocolMetrics {
    latency: number;
    jitter: number;
    loss: number;
    routesReceived: number;
}

export interface LinkSLA {
  id: string;
  providerName: string;
  interface: string;
  
  // Dual Stack Health
  v4: ProtocolMetrics;
  v6: ProtocolMetrics;
  
  qualityScore: number; // 0-100
  slaStatus: 'COMPLIANT' | 'DEGRADED' | 'VIOLATED';
  aiAnalysis: string; // AI generated insight
}

export interface PeeringOpportunity {
  asn: number;
  name: string;
  currentTraffic: number; // Gbps
  currentPath: string; // "Via Transit Tier-1"
  engineeringHoursSaved: number; // Tempo estimado economizado na configuração/negociação
  commonIX: string[]; // PTTs em comum
  winLatency: number; // Ganho de latência estimado
}

export interface TrafficPrediction {
  time: string;
  linkName: string;
  currentUsage: number;
  predictedUsage: number;
  capacity: number;
  confidence: number;
}

export interface AIDecision {
  id: string;
  timestamp: number;
  type: 'REROUTE' | 'PREPEND' | 'LOCAL_PREF' | 'COMMUNITY' | 'PEERING_SETUP' | 'BLACKHOLE';
  protocol: 'IPv4' | 'IPv6'; // NEW: Dual Stack Support
  targetPrefix: string; // Ex: AS2906 (Netflix)
  affectedService: string;
  
  // Decisão detalhada
  sourceLink: string; // Link antigo
  targetLink: string; // Novo link
  
  estimatedTimeSaved: number; // Minutos economizados pelo operador

  // Métricas Antes/Depois (Simuladas/Previstas)
  metricsBefore: {
    latency: number;
    jitter: number;
    loss: number;
    saturation: number;
    hopCount: number; // Adicionado: Saltos AS-Path
  };
  metricsAfter: {
    latency: number;
    jitter: number;
    loss: number;
    saturation: number;
    hopCount: number; // Adicionado: Saltos AS-Path
  };

  bgpCommand: string; // O comando exato
  routerId: string;
  routerVendor: 'HUAWEI' | 'CISCO' | 'JUNIPER';
  reason: string;
  aiModel: string; // "Titan IA"
  confidence: number; // 0-1
  status: 'APLICADO' | 'REVERTIDO' | 'PENDENTE' | 'REJEITADO';
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS' | 'DEBUG';
  module: 'NETFLOW' | 'TITAN_IA_PREDICT' | 'BGP_SPEAKER' | 'PEERING_DB' | 'SLA_MONITOR';
  message: string;
}

// Navigation Types
export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  TOPOLOGY = 'TOPOLOGIA_REDE', // NEW
  NETWORK_ANALYTICS = 'ANALISE_REDE', 
  TRAFFIC_ENG = 'ENGENHARIA_TRAFEGO',
  REAL_TIME = 'REAL_TIME_ROUTES',
  TICKETS = 'CENTRAL_TICKETS',
  USERS = 'GESTAO_USUARIOS',
  PEERING = 'PEERING_INTEL',
  PREDICTION = 'PREDICAO_CAPACIDADE',
  QUALITY_GUARD = 'SLA_QUALITY_GUARD',
  TITAN_IA = 'TITAN_IA'
}