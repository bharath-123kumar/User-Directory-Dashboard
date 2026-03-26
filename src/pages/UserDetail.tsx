import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Globe, Briefcase, Mail, User as UserIcon, ShieldCheck, Database, Link, Map as MapIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import type { User } from '../types/user';
import { MOCK_USERS } from '../services/mockData';

const UserDetail: React.FC = () => {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = () => {
      const foundUser = MOCK_USERS.find(u => u.id === Number(id));
      setUser(foundUser || null);
      setLoading(false);
    };

    if (id) {
      const timer = setTimeout(fetchUser, 500);
      return () => clearTimeout(timer);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="font-mono text-sm tracking-widest text-primary animate-pulse uppercase">Decrypting Profile Data...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-20 luxury-card p-10 max-w-lg mx-auto mt-20">
        <h2 className="text-3xl font-bold mb-4">Error 404: Member Missing</h2>
        <p className="text-text-dim mb-8">The requested profile cannot be located in the structured registry.</p>
        <button onClick={() => navigate('/')} className="btn-primary flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-bold hover:shadow-2xl hover:shadow-primary/40 transition-all">
          <ArrowLeft className="w-5 h-5" /> Return to Hub
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20 animate-entry">
      <div className="flex items-center justify-between">
        <motion.button
          whileHover={{ x: -10 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-3 text-text-muted hover:text-primary transition-all border-none bg-transparent group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary">
            <ArrowLeft className="w-5 h-5" />
          </div>
          <span className="font-mono text-sm font-bold tracking-[0.2em] uppercase">Return to Directory</span>
        </motion.button>
        
        <div className="flex items-center gap-2 bg-slate-800/30 px-4 py-2 rounded-full border border-border">
          <ShieldCheck className="w-4 h-4 text-accent" />
          <span className="text-[10px] font-bold tracking-widest text-text-dim uppercase">Credential Verified</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="luxury-card p-12 flex flex-col items-center text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
            <div className="w-48 h-48 bg-primary/10 rounded-full flex items-center justify-center mb-8 ring-8 ring-primary/5 group-hover:ring-primary/10 group-hover:scale-105 transition-all duration-700">
              <UserIcon className="w-24 h-24 text-primary" />
            </div>
            
            <motion.h2 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-5xl font-extrabold mb-2 tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>
              {user.name}
            </motion.h2>
            <p className="text-secondary font-mono tracking-[0.3em] font-bold mb-10 text-sm uppercase">@{user.username}</p>
            
            <div className="w-full space-y-4 pt-10 border-t border-border/50">
              <div className="flex items-center gap-4 text-text-muted hover:text-primary transition-colors p-4 hover:bg-slate-800/40 rounded-2xl group/item">
                <Mail className="w-6 h-6 text-primary group-hover/item:rotate-12 transition-transform" />
                <span className="text-lg font-medium">{user.email}</span>
              </div>
              <div className="flex items-center gap-4 text-text-muted hover:text-primary transition-colors p-4 hover:bg-slate-800/40 rounded-2xl group/item">
                <Phone className="w-6 h-6 text-primary group-hover/item:rotate-12 transition-transform" />
                <span className="text-lg font-medium">{user.phone}</span>
              </div>
              <div className="flex items-center gap-4 text-text-muted hover:text-primary transition-colors p-4 hover:bg-slate-800/40 rounded-2xl group/item">
                <Globe className="w-6 h-6 text-primary group-hover/item:rotate-12 transition-transform" />
                <span className="text-lg font-medium">{user.website}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-12">
          {/* Professional Details Section */}
          <div className="luxury-card p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
              <Database className="w-32 h-32 text-primary" />
            </div>
            
            <h3 className="text-2xl font-bold mb-10 flex items-center gap-4 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              <Briefcase className="w-8 h-8 text-primary" />
              Corporate Structure
            </h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase mb-3">Principal Entity</p>
                <h4 className="text-3xl font-extrabold text-accent mb-2">{user.company.name}</h4>
              </div>
              
              <div className="p-8 bg-slate-900/60 rounded-3xl border border-border group-hover:border-primary/30 transition-all">
                <p className="text-xl italic text-slate-300 mb-6 leading-relaxed">"{user.company.catchPhrase}"</p>
                <div className="flex flex-wrap gap-3">
                  {user.company.bs.split(' ').map((tag, i) => (
                    <span key={i} className="px-4 py-2 bg-primary/20 text-primary rounded-xl border border-primary/20 text-xs font-bold uppercase tracking-widest">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Location intelligence Section */}
          <div className="luxury-card p-12 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity">
              <MapIcon className="w-32 h-32 text-accent" />
            </div>

            <h3 className="text-2xl font-bold mb-10 flex items-center gap-4 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              <MapPin className="w-8 h-8 text-accent" />
              Geo-Intelligence
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="space-y-2">
                  <p className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase">Registered Street</p>
                  <p className="text-xl font-bold text-text-main">{user.address.street}</p>
                  <p className="text-text-dim">{user.address.suite}</p>
               </div>
               <div className="space-y-2">
                  <p className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase">Operational Hub</p>
                  <p className="text-xl font-bold text-accent">{user.address.city}</p>
                  <p className="text-secondary font-bold">{user.address.zipcode}</p>
               </div>
               <div className="md:col-span-2 p-6 bg-slate-900/40 rounded-2xl border border-border/40 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-slate-600 uppercase mb-1">Satellite Coordinates</p>
                    <p className="font-mono text-xs text-text-dim uppercase tracking-widest">LAT:{user.address.geo.lat} {" // "} LNG:{user.address.geo.lng}</p>
                  </div>
                  <motion.div whileHover={{ scale: 1.1 }} className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center cursor-pointer">
                    <Link className="w-5 h-5 text-accent" />
                  </motion.div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
