import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronUp, ChevronDown, User as UserIcon, Mail, Phone, Building2, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { User } from '../types/user';
import { MOCK_USERS } from '../services/mockData';

const Dashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: 'name' | 'company.name'; direction: 'asc' | 'desc' } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulated loading for premium experience
    const loadUsers = () => {
      setUsers(MOCK_USERS);
      setLoading(false);
    };

    const timer = setTimeout(loadUsers, 800);
    return () => clearTimeout(timer);
  }, []);

  const sortedAndFilteredUsers = useMemo(() => {
    let result = users.filter(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortConfig) {
      result = [...result].sort((a, b) => {
        const aValue = sortConfig.key === 'company.name' ? a.company.name : a.name;
        const bValue = sortConfig.key === 'company.name' ? b.company.name : b.name;

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [users, searchTerm, sortConfig]);

  const requestSort = (key: 'name' | 'company.name') => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: 'name' | 'company.name') => {
    if (sortConfig?.key !== key) return <ChevronUp className="w-4 h-4 opacity-10" />;
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-primary" />;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="font-mono text-sm tracking-widest text-primary animate-pulse uppercase">Initializing Luxury Directory...</p>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-entry">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <div className="w-1 h-8 bg-primary rounded-full"></div>
             <p className="text-secondary font-mono text-sm tracking-widest font-bold uppercase">Executive Registry</p>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>
             User<span className="text-primary italic">Hub</span>
          </h1>
          <p className="text-text-dim text-lg tracking-tight">Structured member directory with advanced luxury intelligence.</p>
        </div>
        
        <div className="relative group w-full">
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full group-focus-within:bg-primary/40 transition-all opacity-40 group-focus-within:opacity-100 duration-1000"></div>
          <div className="relative search-container flex items-center bg-card-bg/60 backdrop-blur-2xl border-2 border-border/80 p-8 rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] focus-within:ring-4 ring-primary/30 focus-within:border-primary transition-all duration-500">
             <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center ring-1 ring-primary/20 group-focus-within:scale-110 group-focus-within:rotate-3 transition-all">
                <Search className="w-8 h-8 text-primary" />
             </div>
             <input
               type="text"
               placeholder="SEARCH MEMBER, ENTITY, OR TELEPHONE..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="bg-transparent border-none text-text-main font-mono placeholder:text-slate-700 outline-none w-full ml-8 text-xl tracking-[0.2em] font-black"
             />
             <div className="hidden md:flex items-center gap-2 px-6 py-3 bg-slate-800/50 rounded-2xl border border-border/50 text-[10px] font-black text-text-dim tracking-widest uppercase">
                Global_Scan::v2.4
             </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Luxury Header */}
        <div className="table-layout header-row">
           <div onClick={() => requestSort('name')} className="flex items-center gap-2 cursor-pointer group hover:text-primary transition-colors">
              <UserIcon className="w-4 h-4" /> <span>NAME</span> {getSortIcon('name')}
           </div>
           <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> <span>CONTACT</span>
           </div>
           <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> <span>TELEPHONE</span>
           </div>
           <div onClick={() => requestSort('company.name')} className="flex items-center gap-2 cursor-pointer group hover:text-primary transition-colors">
              <Building2 className="w-4 h-4" /> <span>ENTITY</span> {getSortIcon('company.name')}
           </div>
        </div>

        {/* Structured Rows */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {sortedAndFilteredUsers.length > 0 ? (
              sortedAndFilteredUsers.map((user, idx) => (
                <motion.div
                  layout
                  key={user.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => navigate(`/user/${user.id}`)}
                  className="luxury-card cursor-pointer spaced-row"
                >
                  <div className="table-layout group">
                    <div>
                      <h2 className="name-text group-hover:text-primary">
                        {user.name}
                      </h2>
                      <p className="font-mono text-xs text-secondary mt-1 tracking-widest">USER_ID::{user.id.toString().padStart(4, '0')}</p>
                    </div>
                    
                    <div>
                      <span className="email-text">{user.email}</span>
                      <p className="text-[10px] uppercase text-slate-500 mt-1 font-bold tracking-widest">Verified Digital Entry</p>
                    </div>
                    
                    <div>
                      <span className="phone-text">{user.phone}</span>
                    </div>

                    <div>
                      <span className="company-text">
                        {user.company.name}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="p-20 text-center luxury-card border-dashed">
                <Terminal className="w-16 h-16 text-slate-800 mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-2">No Member Found</h3>
                <p className="text-text-dim max-w-sm mx-auto">Access denied. Refine your search query to identify registered members in the structured hub.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
