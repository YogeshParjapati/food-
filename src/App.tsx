import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import { motion } from 'motion/react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen relative">
      <div className="atmosphere-bg" />
      
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      
      <main>
        <Hero />
        
        <CategoryGrid />

        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-accent font-mono text-xs tracking-widest uppercase mb-4 block"
              >
                Fresh Arrivals
              </motion.span>
              <h2 className="font-serif text-5xl tracking-tight">Trending Selection</h2>
            </div>
            <button className="text-sm font-bold uppercase tracking-widest text-white/40 hover:text-accent transition-colors">
              Explore All Products
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAdd={addToCart} 
              />
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-24">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="glass-card p-12 md:p-24 text-center relative overflow-hidden group"
          >
            <div className="relative z-10">
              <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-tight">
                Experience the <br />
                <span className="italic text-gradient">Aura of Freshness</span>
              </h2>
              <p className="text-white/50 mb-12 max-w-xl mx-auto text-lg leading-relaxed">
                Join our exclusive community for early access to premium harvests, 
                curated selections, and lightning-fast priority delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-8 py-4 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                />
                <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-accent hover:text-white transition-all shadow-xl shadow-white/5">
                  Join Now
                </button>
              </div>
            </div>
            
            {/* Background decorative glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 blur-[100px] rounded-full group-hover:bg-accent/10 transition-colors duration-700"></div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-20 bg-black/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-accent p-2 rounded-full">
                <span className="text-white text-xl">✨</span>
              </div>
              <span className="font-serif italic text-3xl tracking-tight">AuraBite</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed">
              Redefining the quick commerce landscape with an immersive, 
              atmospheric experience. Quality delivered with soul.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white/80">Experience</h4>
            <ul className="text-sm space-y-4 text-white/40">
              <li><a href="#" className="hover:text-accent transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Sourcing</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Premium Membership</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-white/80">Support</h4>
            <ul className="text-sm space-y-4 text-white/40">
              <li><a href="#" className="hover:text-accent transition-colors">Concierge</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Delivery Map</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-white/20">© 2026 AURABITE IMMERSIVE COMMERCE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-white/40">
            <a href="#" className="hover:text-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-accent transition-colors">Twitter</a>
            <a href="#" className="hover:text-accent transition-colors">Vimeo</a>
          </div>
        </div>
      </footer>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
}
