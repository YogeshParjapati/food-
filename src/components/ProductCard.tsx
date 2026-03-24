import React from 'react';
import { Plus, Clock, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="glass-card p-4 group flex flex-col h-full"
    >
      <div className="relative aspect-square mb-6 overflow-hidden rounded-2xl">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 border border-white/10">
          <Clock className="w-3 h-3 text-accent" />
          {product.timeToDeliver}
        </div>
        <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md text-white p-1.5 rounded-full border border-white/10">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
        </div>
      </div>
      
      <div className="flex flex-col gap-1.5 mb-6 px-1">
        <span className="text-[10px] font-bold tracking-widest uppercase text-accent">{product.category}</span>
        <h3 className="font-semibold text-lg leading-tight group-hover:text-accent transition-colors">{product.name}</h3>
        <span className="text-xs text-white/40">{product.weight}</span>
      </div>

      <div className="flex items-center justify-between mt-auto px-1">
        <div className="flex flex-col">
          <span className="text-[10px] text-white/30 uppercase font-bold">Price</span>
          <span className="font-serif text-2xl tracking-tight">₹{product.price}</span>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onAdd(product)}
          className="bg-white text-black p-3 rounded-full shadow-lg shadow-white/5 hover:bg-accent hover:text-white transition-all duration-300"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};
