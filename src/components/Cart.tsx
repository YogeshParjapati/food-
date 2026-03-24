import React from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-black/40 backdrop-blur-3xl z-[70] border-l border-white/10 flex flex-col shadow-2xl"
          >
            <div className="p-8 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-3xl tracking-tight">Your Selection</h2>
                <p className="text-xs text-white/40 uppercase tracking-widest mt-1">{items.length} Items</p>
              </div>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-white/5 transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-white/20" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-white/60">Your bag is empty</p>
                    <p className="text-sm text-white/30 mt-2">Add some freshness to your sanctuary.</p>
                  </div>
                  <button onClick={onClose} className="text-accent font-bold uppercase tracking-widest text-xs hover:underline underline-offset-8">
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={item.id} 
                    className="flex gap-6 items-center"
                  >
                    <img src={item.image} alt={item.name} className="w-24 h-24 rounded-2xl object-cover border border-white/10" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-white/90">{item.name}</h4>
                      <p className="text-xs text-white/40 mt-1">{item.weight}</p>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center bg-white/5 rounded-full border border-white/10 p-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-4 text-sm font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-serif text-xl">₹{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-8 border-t border-white/10 bg-black/20 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-white/40">
                    <span>Subtotal</span>
                    <span>₹{total}</span>
                  </div>
                  <div className="flex justify-between text-sm text-white/40">
                    <span>Delivery</span>
                    <span className="text-accent font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between items-end pt-4">
                    <span className="font-medium">Total Amount</span>
                    <span className="font-serif text-4xl text-accent">₹{total}</span>
                  </div>
                </div>
                
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white text-black py-5 rounded-full font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-white/5"
                >
                  Confirm Order
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
