import React from 'react';
import { Search, ShoppingCart, Menu, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick }) => {
  return (
    <nav className="sticky top-0 z-50 glass-nav px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="bg-accent p-2 rounded-full accent-glow">
            <Sparkles className="text-white w-5 h-5 fill-white" />
          </div>
          <span className="font-serif italic text-2xl tracking-tight">AuraBite</span>
        </motion.div>

        <div className="hidden md:flex flex-1 max-w-lg mx-12">
          <div className="relative w-full group">
            <input
              type="text"
              placeholder="What are you craving?"
              className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all placeholder:text-white/30"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-accent transition-colors" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="hidden sm:block text-sm font-medium text-white/70 hover:text-white transition-colors">
            Sign In
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCartClick}
            className="relative bg-accent text-white px-6 py-2.5 rounded-full font-semibold text-sm accent-glow flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-accent w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold border-2 border-accent">
                {cartCount}
              </span>
            )}
          </motion.button>
          <button className="md:hidden text-white/70">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};
