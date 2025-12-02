import express from 'express';
import cors from 'cors';
import pg from 'pg';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { 
  cors: { 
    origin: "*",
    methods: ["GET", "POST"]
  } 
});

const port = process.env.PORT || 3001;

// Configuração Banco de Dados (PostgreSQL Nativo)
const pool = new pg.Pool({
  user: process.env.DB_USER || 'titan_admin',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'noctitan',
  password: process.env.DB_PASS || 'TitanSecurePass2024!', 
  port: 5432,
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- LOGICA DE REAÇÃO BGP ---

// Endpoint chamado pelo script Python (ExaBGP Pipe)
app.post('/api/bgp/update', async (req, res) => {
  /*
    Este endpoint recebe os dados brutos do ExaBGP.
    Payload esperado: { type: 'update', neighbor: 'x.x.x.x', prefix: 'x.x.x.x/x', ... }
  */
  const { type, neighbor, prefix, next_hop, as_path, community } = req.body;
  
  console.log(`[BGP] Recebido: ${type} | Pfx: ${prefix} | Peer: ${neighbor}`);

  try {
    const timestamp = new Date();

    // 1. Salvar Log no Banco
    await pool.query(
      'INSERT INTO bgp_events (type, neighbor, prefix, next_hop, as_path, community, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [type, neighbor, prefix, next_hop, JSON.stringify(as_path), JSON.stringify(community), timestamp]
    );

    // 2. Análise de Segurança (Exemplo: Blackhole Automático)
    // Se receber uma community de Blackhole (ex: 666), alertar frontend
    if (community && community.includes('666')) {
        io.emit('alert', { 
            level: 'CRITICAL', 
            message: `BLACKHOLE DETECTADO: ${prefix} via ${neighbor}` 
        });
    }

    // 3. Emitir para o Frontend em Tempo Real (Socket.io)
    io.emit('bgp_update', { 
        type, 
        neighbor, 
        prefix, 
        path: as_path, 
        timestamp 
    });

    res.status(200).json({ status: 'processed' });
  } catch (err) {
    console.error('Erro ao processar evento BGP:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

// --- API GERAL ---

app.get('/api/logs', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM bgp_events ORDER BY created_at DESC LIMIT 100');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'TITAN ONLINE', db: 'CONNECTED', bgp_listener: 'ACTIVE' });
});

// Iniciar Servidor
httpServer.listen(port, () => {
  console.log(`TITAN Backend rodando na porta ${port}`);
});
