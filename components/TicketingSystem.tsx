
import React, { useState } from 'react';
import { Ticket, User } from '../types';
import { Ticket as TicketIcon, AlertTriangle, MessageSquare, User as UserIcon, CheckCircle, Clock, Filter, Plus, X } from 'lucide-react';

interface Props {
  tickets: Ticket[];
  currentUser: User;
  users: User[];
  onAddTicket: (ticket: Ticket) => void;
  onUpdateTicket: (id: string, updates: Partial<Ticket>) => void;
}

const TicketingSystem: React.FC<Props> = ({ tickets, currentUser, users, onAddTicket, onUpdateTicket }) => {
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  
  // New Ticket State
  const [newTicket, setNewTicket] = useState<{
    title: string;
    description: string;
    priority: Ticket['priority'];
    category: Ticket['category'];
    assignedTo: string;
    relatedAsn: string;
    protocol: 'IPv4' | 'IPv6' | 'BOTH';
  }>({
    title: '',
    description: '',
    priority: 'MEDIUM',
    category: 'ROUTE_ANOMALY',
    assignedTo: '',
    relatedAsn: '',
    protocol: 'IPv4'
  });

  const filteredTickets = tickets.filter(t => filterStatus === 'ALL' || t.status === filterStatus);

  const getPriorityColor = (p: string) => {
      switch(p) {
          case 'CRITICAL': return 'text-neon-red border-neon-red bg-neon-red/10';
          case 'HIGH': return 'text-neon-amber border-neon-amber bg-neon-amber/10';
          default: return 'text-blue-400 border-blue-400 bg-blue-400/10';
      }
  };

  const getUserName = (id: string) => users.find(u => u.id === id)?.name || id;

  const handleCreateTicket = (e: React.FormEvent) => {
      e.preventDefault();
      const ticket: Ticket = {
          id: `TKT-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`,
          title: newTicket.title,
          description: newTicket.description,
          status: 'OPEN',
          priority: newTicket.priority,
          category: newTicket.category,
          relatedAsn: newTicket.relatedAsn || undefined,
          relatedPrefix: '',
          protocol: newTicket.protocol,
          assignedTo: newTicket.assignedTo || undefined,
          createdBy: currentUser.id,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          comments: []
      };
      onAddTicket(ticket);
      setShowNewTicketModal(false);
      // Reset form
      setNewTicket({
        title: '', description: '', priority: 'MEDIUM', category: 'ROUTE_ANOMALY', assignedTo: '', relatedAsn: '', protocol: 'IPv4'
      });
  };

  return (
    <div className="h-full flex gap-6 relative">
       {/* Ticket List */}
       <div className={`${selectedTicket ? 'w-1/2' : 'w-full'} flex flex-col gap-4 transition-all duration-300`}>
          <div className="bg-cyber-gray border border-cyber-border rounded-lg p-4 flex justify-between items-center">
             <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <TicketIcon className="text-neon-purple" /> Central de Tickets (Guardian)
                </h2>
                <p className="text-xs text-gray-500 font-mono">Gerenciamento de anomalias de rota e infraestrutura</p>
             </div>
             <button 
                onClick={() => setShowNewTicketModal(true)}
                className="bg-neon-blue/10 hover:bg-neon-blue text-neon-blue hover:text-white border border-neon-blue/50 px-4 py-2 rounded text-xs font-bold flex items-center gap-2 transition-colors"
             >
                <Plus size={14} /> NOVO TICKET
             </button>
          </div>

          <div className="flex gap-2 text-xs font-mono overflow-x-auto pb-2">
             {[
                 { id: 'ALL', label: 'TODOS' }, 
                 { id: 'OPEN', label: 'ABERTOS' }, 
                 { id: 'IN_PROGRESS', label: 'EM ANÁLISE' }, 
                 { id: 'RESOLVED', label: 'RESOLVIDOS' }
             ].map(status => (
                 <button 
                    key={status.id}
                    onClick={() => setFilterStatus(status.id)}
                    className={`px-3 py-1 rounded border ${filterStatus === status.id ? 'bg-white/10 text-white border-white/30' : 'text-gray-500 border-transparent hover:text-gray-300'}`}
                 >
                    {status.label}
                 </button>
             ))}
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
             {filteredTickets.map(ticket => (
                 <div 
                    key={ticket.id}
                    onClick={() => setSelectedTicket(ticket)}
                    className={`bg-black/40 border ${selectedTicket?.id === ticket.id ? 'border-neon-blue' : 'border-cyber-border'} hover:border-white/30 p-4 rounded-lg cursor-pointer transition-all group`}
                 >
                    <div className="flex justify-between items-start mb-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getPriorityColor(ticket.priority)}`}>
                            {ticket.priority}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">{new Date(ticket.createdAt).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1 group-hover:text-neon-blue transition-colors">{ticket.title}</h3>
                    <p className="text-xs text-gray-400 truncate mb-3">{ticket.description}</p>
                    
                    <div className="flex items-center gap-4 text-[10px] text-gray-500 border-t border-white/5 pt-2">
                        <div className="flex items-center gap-1">
                            <UserIcon size={10} /> {getUserName(ticket.assignedTo || '') || 'Não atribuído'}
                        </div>
                        <div className="flex items-center gap-1">
                             <div className={`w-2 h-2 rounded-full ${ticket.protocol === 'IPv6' ? 'bg-purple-500' : 'bg-blue-500'}`}></div>
                             {ticket.protocol}
                        </div>
                        <div className="flex items-center gap-1 ml-auto">
                            <MessageSquare size={10} /> {ticket.comments.length}
                        </div>
                    </div>
                 </div>
             ))}
          </div>
       </div>

       {/* Detail View */}
       {selectedTicket && (
           <div className="w-1/2 bg-cyber-gray border border-cyber-border rounded-lg flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
               <div className="p-6 border-b border-cyber-border bg-black/20">
                   <div className="flex justify-between items-start mb-4">
                       <div>
                          <h2 className="text-xl font-bold text-white">{selectedTicket.title}</h2>
                          <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs font-mono text-neon-blue border border-neon-blue/30 px-2 py-0.5 rounded bg-neon-blue/10">
                                  {selectedTicket.id}
                              </span>
                              <span className="text-xs font-mono text-gray-400">{selectedTicket.category.replace('_', ' ')}</span>
                          </div>
                       </div>
                       <button onClick={() => setSelectedTicket(null)} className="text-gray-500 hover:text-white">Fechar</button>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-4 text-xs font-mono text-gray-300 bg-black/40 p-3 rounded">
                       <div>
                           <span className="text-gray-500 block mb-1">Status</span>
                           <span className="text-white font-bold">{selectedTicket.status.replace('_', ' ')}</span>
                       </div>
                       <div>
                           <span className="text-gray-500 block mb-1">Protocolo</span>
                           <span className={`${selectedTicket.protocol === 'IPv6' ? 'text-purple-400' : 'text-blue-400'} font-bold`}>{selectedTicket.protocol}</span>
                       </div>
                       <div>
                           <span className="text-gray-500 block mb-1">ASN / Prefixo</span>
                           <span className="text-white">{selectedTicket.relatedAsn || 'N/A'} {selectedTicket.relatedPrefix ? `/ ${selectedTicket.relatedPrefix}` : ''}</span>
                       </div>
                       <div>
                           <span className="text-gray-500 block mb-1">Responsável</span>
                           <span className="text-white">{getUserName(selectedTicket.assignedTo || '') || 'Fila Geral'}</span>
                       </div>
                   </div>
               </div>

               <div className="p-6 flex-1 overflow-y-auto bg-black/20">
                   <p className="text-sm text-gray-300 leading-relaxed mb-6 border-l-2 border-gray-700 pl-4">
                       {selectedTicket.description}
                   </p>

                   <h3 className="text-xs font-bold text-gray-500 uppercase mb-4 flex items-center gap-2">
                       <Clock size={12} /> Timeline & Comentários
                   </h3>
                   
                   <div className="space-y-4">
                       {selectedTicket.comments.map(comment => (
                           <div key={comment.id} className={`flex gap-3 ${comment.isSystemLog ? 'opacity-70' : ''}`}>
                               <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                                   comment.isSystemLog ? 'bg-gray-800 text-gray-400' : 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30'
                               }`}>
                                   {comment.userName.substring(0,2)}
                               </div>
                               <div className="flex-1">
                                   <div className="flex justify-between items-center mb-1">
                                       <span className={`text-xs font-bold ${comment.isSystemLog ? 'text-neon-purple' : 'text-white'}`}>{comment.userName}</span>
                                       <span className="text-[10px] text-gray-600">{new Date(comment.timestamp).toLocaleTimeString()}</span>
                                   </div>
                                   <div className={`text-xs p-2 rounded ${comment.isSystemLog ? 'bg-black border border-gray-800 text-gray-400 font-mono' : 'bg-white/5 text-gray-300'}`}>
                                       {comment.text}
                                   </div>
                               </div>
                           </div>
                       ))}
                       {selectedTicket.comments.length === 0 && (
                           <p className="text-gray-600 text-xs italic">Nenhum comentário registrado.</p>
                       )}
                   </div>
               </div>
               
               <div className="p-4 border-t border-cyber-border bg-black/40">
                   <input 
                      type="text" 
                      placeholder="Adicionar comentário ou atualização..." 
                      className="w-full bg-black border border-gray-700 rounded p-2 text-xs text-white focus:border-neon-blue outline-none"
                   />
               </div>
           </div>
       )}

       {/* Create Ticket Modal */}
       {showNewTicketModal && (
           <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-8">
               <div className="bg-[#0a0a0f] border border-cyber-border w-full max-w-2xl rounded-lg shadow-2xl flex flex-col max-h-full">
                   <div className="p-4 border-b border-cyber-border flex justify-between items-center">
                       <h3 className="text-lg font-bold text-white flex items-center gap-2">
                           <TicketIcon className="text-neon-blue" size={18} /> Novo Ticket Guardian
                       </h3>
                       <button onClick={() => setShowNewTicketModal(false)} className="text-gray-500 hover:text-white">
                           <X size={18} />
                       </button>
                   </div>
                   
                   <form onSubmit={handleCreateTicket} className="p-6 overflow-y-auto space-y-4">
                       <div className="grid grid-cols-2 gap-4">
                           <div className="col-span-2">
                               <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Título da Ocorrência</label>
                               <input 
                                   required
                                   type="text" 
                                   className="w-full bg-cyber-gray border border-gray-700 rounded p-2 text-sm text-white focus:border-neon-blue outline-none"
                                   placeholder="Ex: Alta latência PTT-SP"
                                   value={newTicket.title}
                                   onChange={e => setNewTicket({...newTicket, title: e.target.value})}
                               />
                           </div>

                           <div>
                               <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Categoria</label>
                               <select 
                                   className="w-full bg-cyber-gray border border-gray-700 rounded p-2 text-sm text-white focus:border-neon-blue outline-none"
                                   value={newTicket.category}
                                   onChange={e => setNewTicket({...newTicket, category: e.target.value as any})}
                               >
                                   <option value="ROUTE_ANOMALY">Anomalia de Rota</option>
                                   <option value="LATENCY">Latência Alta</option>
                                   <option value="PACKET_LOSS">Perda de Pacotes</option>
                                   <option value="BGP_FLAP">BGP Flapping</option>
                                   <option value="HW_FAILURE">Falha de Hardware</option>
                               </select>
                           </div>

                           <div>
                               <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Prioridade</label>
                               <select 
                                   className="w-full bg-cyber-gray border border-gray-700 rounded p-2 text-sm text-white focus:border-neon-blue outline-none"
                                   value={newTicket.priority}
                                   onChange={e => setNewTicket({...newTicket, priority: e.target.value as any})}
                               >
                                   <option value="LOW">Baixa</option>
                                   <option value="MEDIUM">Média</option>
                                   <option value="HIGH">Alta</option>
                                   <option value="CRITICAL">Crítica</option>
                               </select>
                           </div>

                           <div className="col-span-2">
                               <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Descrição Detalhada</label>
                               <textarea 
                                   required
                                   rows={3}
                                   className="w-full bg-cyber-gray border border-gray-700 rounded p-2 text-sm text-white focus:border-neon-blue outline-none"
                                   placeholder="Descreva o problema..."
                                   value={newTicket.description}
                                   onChange={e => setNewTicket({...newTicket, description: e.target.value})}
                               ></textarea>
                           </div>

                           <div>
                               <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Protocolo</label>
                               <div className="flex bg-cyber-gray rounded p-1 border border-gray-700">
                                   {(['IPv4', 'IPv6', 'BOTH'] as const).map(p => (
                                       <button
                                           key={p}
                                           type="button"
                                           onClick={() => setNewTicket({...newTicket, protocol: p})}
                                           className={`flex-1 text-xs py-1 rounded transition-colors ${newTicket.protocol === p ? 'bg-gray-700 text-white font-bold' : 'text-gray-500'}`}
                                       >
                                           {p}
                                       </button>
                                   ))}
                               </div>
                           </div>

                            <div>
                               <label className="text-xs text-gray-500 font-bold uppercase block mb-1">ASN Relacionado (Opcional)</label>
                               <input 
                                   type="text" 
                                   className="w-full bg-cyber-gray border border-gray-700 rounded p-2 text-sm text-white focus:border-neon-blue outline-none"
                                   placeholder="Ex: AS1234"
                                   value={newTicket.relatedAsn}
                                   onChange={e => setNewTicket({...newTicket, relatedAsn: e.target.value})}
                               />
                           </div>

                           <div className="col-span-2">
                               <label className="text-xs text-gray-500 font-bold uppercase block mb-1">Atribuir a Usuário</label>
                               <select 
                                   className="w-full bg-cyber-gray border border-gray-700 rounded p-2 text-sm text-white focus:border-neon-blue outline-none"
                                   value={newTicket.assignedTo}
                                   onChange={e => setNewTicket({...newTicket, assignedTo: e.target.value})}
                               >
                                   <option value="">-- Fila Geral (Sem atribuição) --</option>
                                   {users.map(u => (
                                       <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                                   ))}
                               </select>
                           </div>
                       </div>
                       
                       <div className="pt-4 flex justify-end gap-3">
                           <button 
                               type="button" 
                               onClick={() => setShowNewTicketModal(false)}
                               className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-white"
                           >
                               CANCELAR
                           </button>
                           <button 
                               type="submit"
                               className="bg-neon-blue hover:bg-blue-600 text-white px-6 py-2 rounded text-xs font-bold transition-colors"
                           >
                               CRIAR TICKET
                           </button>
                       </div>
                   </form>
               </div>
           </div>
       )}
    </div>
  );
};

export default TicketingSystem;
