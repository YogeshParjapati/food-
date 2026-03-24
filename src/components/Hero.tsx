import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden px-6 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-accent mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            DELIVERING IN 10 MINUTES
          </motion.div>
          
          <h1 className="font-serif text-6xl md:text-8xl leading-[1.1] mb-8">
            The Art of <br />
            <span className="italic text-gradient">Freshness.</span>
          </h1>
          
          <p className="text-lg text-white/60 mb-10 max-w-lg leading-relaxed">
            Experience a new era of grocery delivery. Hand-picked quality, 
            delivered with atmospheric speed directly to your sanctuary.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-2xl shadow-white/10"
            >
              Start Order
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <button className="px-10 py-4 rounded-full font-bold text-lg border border-white/20 hover:bg-white/5 transition-colors">
              View Menu
            </button>
          </div>
        </motion.div>
        
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-20"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden glass-card p-4 animate-float">
              <img 
                src="https://picsum.photos/seed/food-luxe/800/1000" 
                alt="Premium Food" 
                className="w-full h-full object-cover rounded-[32px] brightness-75 hover:brightness-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          
          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -top-10 -right-10 w-32 h-32 glass-card flex items-center justify-center text-4xl z-30"
          >
            🍇
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -bottom-10 -left-10 w-24 h-24 glass-card flex items-center justify-center text-3xl z-30"
          >
            🥑
          </motion.div>
        </div>
      </div>
      
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/10 blur-[120px] rounded-full -z-10"></div>
    </section>
  );
};
