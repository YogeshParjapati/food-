import React from 'react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';

export const CategoryGrid: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col items-center text-center mb-16">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-accent font-mono text-xs tracking-widest uppercase mb-4"
        >
          Curated Collections
        </motion.span>
        <h2 className="font-serif text-5xl tracking-tight">Browse by Category</h2>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {CATEGORIES.map((cat, index) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass-card p-8 flex flex-col items-center justify-center gap-6 cursor-pointer group transition-all hover:bg-white/10"
          >
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-500">
              {cat.icon}
            </div>
            <span className="text-sm font-semibold tracking-wide text-white/80 group-hover:text-white">{cat.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
