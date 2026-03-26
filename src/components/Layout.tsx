import React from 'react';
import { motion } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-main">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/20 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-secondary/10 blur-[150px] rounded-full"></div>

      <header className="fixed top-0 left-0 right-0 z-50 bg-main/80 backdrop-blur-xl border-b border-border/50">
        <div className="container py-4 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-black tracking-tighter"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            User<span className="text-primary italic">Hub</span>
          </motion.div>
          
          <nav>
            <ul className="flex list-none gap-10">
              <li>
                <a href="/" className="font-mono text-[10px] font-bold tracking-[0.3em] text-text-muted hover:text-primary transition-all uppercase">
                  Terminal
                </a>
              </li>
              <li>
                <a href="/" className="font-mono text-[10px] font-bold tracking-[0.3em] text-text-muted hover:text-primary transition-all uppercase">
                  Registry
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="pt-24 pb-20 relative z-10">
        <div className="container">
          {children}
        </div>
      </main>

      <footer className="border-t border-border mt-auto relative z-10">
        <div className="container py-12 flex flex-col md:flex-row items-center justify-between text-text-dim text-[10px] font-bold tracking-[0.2em] uppercase">
          <p>© {new Date().getFullYear()} Luxury Directory Terminal</p>
          <div className="flex gap-10 mt-6 md:mt-0">
            <a href="/" className="hover:text-primary transition-colors">Security Protocol</a>
            <a href="/" className="hover:text-primary transition-colors">Privacy Shield</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
