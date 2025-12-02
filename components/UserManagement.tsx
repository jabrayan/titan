
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { User as UserIcon, Shield, Plus, Trash2, Mail, Key } from 'lucide-react';

interface Props {
  users: User[];
  onAddUser: (user: User) => void;
}

const UserManagement: React.FC<Props> = ({ users, onAddUser }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    role: UserRole.NOC_LEVEL_1,
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const initials = newUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    
    const user: User = {
      id: `u${Date.now()}`,
      name: newUser.name,
      role: newUser.role,
      avatar: initials,
      permissions: [] // Logic to assign permissions based on role could go here
    };

    onAddUser(user);
    setIsAdding(false);
    setNewUser({ name: '', role: UserRole.NOC_LEVEL_1, email: '' });
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN: return 'Administrador Full';
      case UserRole.ENGINEER: return 'Engenheiro de Redes';
      case UserRole.NOC_LEVEL_1: return 'Analista NOC N1';
      case UserRole.NOC_LEVEL_2: return 'Analista NOC N2';
      case UserRole.VIEWER: return 'Visualizador (Read-Only)';
      default: return role;
    }
  };

  return (
    <div className="h-full flex gap-6">
      {/* User List */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-cyber-gray border border-cyber-border rounded-lg p-6 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <UserIcon className="text-neon-blue" /> Gestão de Usuários
            </h2>
            <p className="text-xs text-gray-500 font-mono mt-1">
              Controle de acesso e níveis de permissão do sistema
            </p>
          </div>
          <button 
            onClick={() => setIsAdding(true)}
            className="bg-neon-blue/10 hover:bg-neon-blue text-neon-blue hover:text-white border border-neon-blue/50 px-4 py-2 rounded text-xs font-bold flex items-center gap-2 transition-all"
          >
            <Plus size={14} /> ADICIONAR USUÁRIO
          </button>
        </div>

        <div className="bg-cyber-gray border border-cyber-border rounded-lg overflow-hidden flex-1">
           <table className="w-full text-left">
              <thead className="bg-black/40 text-xs font-mono uppercase text-gray-500 border-b border-white/5">
                 <tr>
                    <th className="p-4">Usuário</th>
                    <th className="p-4">Função (Role)</th>
                    <th className="p-4">ID Sistema</th>
                    <th className="p-4 text-right">Ações</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                 {users.map(user => (
                    <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                       <td className="p-4">
                          <div className="flex items-center gap-3">
                             <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                               user.role === UserRole.ADMIN ? 'bg-neon-red text-white' : 'bg-blue-600 text-white'
                             }`}>
                                {user.avatar}
                             </div>
                             <div>
                                <p className="font-bold text-white">{user.name}</p>
                                <p className="text-[10px] text-gray-500 font-mono">user@{user.name.toLowerCase().replace(' ', '.')}.noc</p>
                             </div>
                          </div>
                       </td>
                       <td className="p-4">
                          <span className={`text-xs font-mono px-2 py-1 rounded border ${
                             user.role === UserRole.ADMIN ? 'border-neon-red/30 text-neon-red bg-neon-red/5' : 
                             user.role === UserRole.ENGINEER ? 'border-neon-purple/30 text-neon-purple bg-neon-purple/5' :
                             'border-blue-500/30 text-blue-400 bg-blue-500/5'
                          }`}>
                             {getRoleLabel(user.role)}
                          </span>
                       </td>
                       <td className="p-4 font-mono text-gray-500 text-xs">
                          {user.id}
                       </td>
                       <td className="p-4 text-right">
                          <button className="text-gray-600 hover:text-neon-red transition-colors" title="Remover (Demo only)">
                             <Trash2 size={16} />
                          </button>
                       </td>
                    </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </div>

      {/* Add User Sidebar / Modal Simulation */}
      {isAdding && (
         <div className="w-1/3 bg-black/80 border-l border-cyber-border p-6 flex flex-col backdrop-blur-md animate-in slide-in-from-right duration-300 absolute right-0 top-0 bottom-0 z-50 shadow-2xl">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                   <Plus size={18} className="text-neon-green" /> Novo Usuário
                </h3>
                <button onClick={() => setIsAdding(false)} className="text-gray-500 hover:text-white">Cancelar</button>
             </div>

             <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                   <label className="text-xs text-gray-400 font-bold uppercase">Nome Completo</label>
                   <div className="relative">
                      <UserIcon className="absolute left-3 top-2.5 text-gray-500" size={14} />
                      <input 
                         required
                         type="text" 
                         value={newUser.name}
                         onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                         className="w-full bg-cyber-gray border border-gray-700 rounded p-2 pl-9 text-sm text-white focus:border-neon-blue outline-none"
                         placeholder="Ex: Ana Silva"
                      />
                   </div>
                </div>

                <div className="space-y-1">
                   <label className="text-xs text-gray-400 font-bold uppercase">Email Corporativo</label>
                   <div className="relative">
                      <Mail className="absolute left-3 top-2.5 text-gray-500" size={14} />
                      <input 
                         required
                         type="email" 
                         value={newUser.email}
                         onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                         className="w-full bg-cyber-gray border border-gray-700 rounded p-2 pl-9 text-sm text-white focus:border-neon-blue outline-none"
                         placeholder="ana.silva@noc.titan"
                      />
                   </div>
                </div>

                <div className="space-y-1">
                   <label className="text-xs text-gray-400 font-bold uppercase">Função / Cargo</label>
                   <div className="relative">
                      <Shield className="absolute left-3 top-2.5 text-gray-500" size={14} />
                      <select 
                         value={newUser.role}
                         onChange={(e) => setNewUser({...newUser, role: e.target.value as UserRole})}
                         className="w-full bg-cyber-gray border border-gray-700 rounded p-2 pl-9 text-sm text-white focus:border-neon-blue outline-none appearance-none"
                      >
                         <option value={UserRole.NOC_LEVEL_1}>Analista NOC N1</option>
                         <option value={UserRole.NOC_LEVEL_2}>Analista NOC N2</option>
                         <option value={UserRole.ENGINEER}>Engenheiro de Redes</option>
                         <option value={UserRole.ADMIN}>Administrador</option>
                         <option value={UserRole.VIEWER}>Visualizador</option>
                      </select>
                   </div>
                </div>

                <div className="space-y-1">
                   <label className="text-xs text-gray-400 font-bold uppercase">Senha Temporária</label>
                   <div className="relative">
                      <Key className="absolute left-3 top-2.5 text-gray-500" size={14} />
                      <input 
                         type="password" 
                         disabled
                         value="Titan@2024"
                         className="w-full bg-black/40 border border-gray-800 rounded p-2 pl-9 text-sm text-gray-500 cursor-not-allowed"
                      />
                   </div>
                   <p className="text-[10px] text-gray-600 mt-1">O usuário será forçado a alterar a senha no primeiro login.</p>
                </div>

                <div className="pt-4">
                   <button 
                      type="submit"
                      className="w-full bg-neon-green/10 hover:bg-neon-green text-neon-green hover:text-black border border-neon-green/50 py-3 rounded font-bold uppercase tracking-wider transition-all"
                   >
                      Criar Acesso
                   </button>
                </div>
             </form>

             <div className="mt-auto bg-blue-900/10 border border-blue-900/30 p-4 rounded text-xs text-blue-300">
                <p className="font-bold mb-1">Nota de Segurança:</p>
                <p>Novos usuários recebem permissões baseadas no grupo (Role-Based Access Control) por padrão.</p>
             </div>
         </div>
      )}
    </div>
  );
};

export default UserManagement;
