/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu as MenuIcon, X, Pizza as PizzaIcon, Phone, MapPin, User, LayoutDashboard, Clock, Truck } from 'lucide-react';
import { CartItem } from './types.ts';
import { pizzaService } from './services/pizzaService.ts';

// Pages
import Home from './pages/Home.tsx';
import Menu from './pages/Menu.tsx';
import About from './pages/About.tsx';
import Contact from './pages/Contact.tsx';
import Cart from './pages/Cart.tsx';
import Checkout from './pages/Checkout.tsx';
import AdminLogin from './pages/Admin/Login.tsx';
import AdminDashboard from './pages/Admin/Dashboard.tsx';

// Context for Cart
interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (uniqueId: string) => void;
  updateQuantity: (uniqueId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();
  const isAdminPage = location.pathname.startsWith('/admin');

  if (isAdminPage) return null;

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 glass mx-auto top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-warm w-10 h-10 rounded-lg flex items-center justify-center font-black text-xl text-stone-950 transform group-hover:rotate-12 transition-transform shadow-lg">
              PK
            </div>
            <div>
              <span className="text-2xl font-black uppercase tracking-tighter text-white block">PIZZA KING</span>
              <span className="text-[10px] text-brand-red uppercase tracking-widest font-bold block">Nazimabad, Karachi</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-bold uppercase tracking-widest hover:text-brand-red transition-all">Home</Link>
            <Link to="/menu" className="text-sm font-bold uppercase tracking-widest opacity-70 hover:opacity-100 hover:text-brand-red transition-all">Menu</Link>
            <Link to="/about" className="text-sm font-bold uppercase tracking-widest opacity-70 hover:opacity-100 hover:text-brand-red transition-all">About</Link>
            <Link to="/contact" className="text-sm font-bold uppercase tracking-widest opacity-70 hover:opacity-100 hover:text-brand-red transition-all">Contact</Link>
            <Link to="/cart" className="relative group p-2">
              <ShoppingCart className="w-6 h-6 group-hover:text-brand-red transition-colors" />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center gap-4">
             <Link to="/cart" className="relative">
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-red text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-dark border-t border-stone-800"
          >
            <div className="px-6 py-10 space-y-6">
              <Link to="/" onClick={() => setIsOpen(false)} className="block text-2xl font-black uppercase italic hover:text-brand-red transition-colors focus:outline-none">Home</Link>
              <Link to="/menu" onClick={() => setIsOpen(false)} className="block text-2xl font-black uppercase italic hover:text-brand-red transition-colors focus:outline-none">Menu</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="block text-2xl font-black uppercase italic hover:text-brand-red transition-colors focus:outline-none">About</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-2xl font-black uppercase italic hover:text-brand-red transition-colors focus:outline-none">Contact</Link>
              <div className="pt-8 border-t border-stone-800">
                <Link to="/admin/login" onClick={() => setIsOpen(false)} className="flex items-center gap-3 text-stone-500 hover:text-brand-red font-black uppercase tracking-widest text-xs">
                  <User className="w-5 h-5 text-brand-red" />
                  <span>Admin Panel Access</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

const MainLayout = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      
      {!isAdminPage && (
        <footer className="bg-brand-dark text-white pt-24 pb-12 mt-auto border-t border-stone-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-16">
            <div className="col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-8 group">
                <div className="bg-warm w-10 h-10 rounded-lg flex items-center justify-center font-black text-xl text-stone-950 transform group-hover:rotate-12 transition-transform shadow-lg">
                  PK
                </div>
                <span className="text-2xl font-black uppercase tracking-tighter text-white">PIZZA KING</span>
              </Link>
              <p className="text-stone-400 max-w-sm mb-8 leading-relaxed font-medium">
                Experience the true taste of Karachi with our authentic flavors and premium quality ingredients. Serving Nazimabad with pride since our inception.
              </p>
              <div className="flex gap-4">
                {['Instagram', 'Facebook', 'Twitter'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center hover:bg-white hover:border-white transition-all group">
                    <span className="sr-only">{social}</span>
                    <div className="w-1 h-1 bg-white rounded-full group-hover:scale-150 transition-transform"></div>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-400 font-medium">
                <li><Link to="/menu" className="hover:text-brand-red transition-colors">Menu</Link></li>
                <li><Link to="/about" className="hover:text-brand-red transition-colors">Our Story</Link></li>
                <li><Link to="/contact" className="hover:text-brand-red transition-colors">Contact Us</Link></li>
                <li><Link to="/admin/login" className="hover:text-brand-red transition-colors">Admin Login</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4 text-gray-400 font-medium">
                <li className="flex gap-3">
                  <MapPin className="w-5 h-5 text-brand-red shrink-0" />
                  <span>Nazimabad No. 3, Karachi</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-brand-red shrink-0" />
                  <span>+92 300 1234567</span>
                </li>
                <li className="flex gap-3">
                  <Clock className="w-5 h-5 text-brand-red shrink-0" />
                  <span>12:00 PM - 02:00 AM</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-stone-900 text-center text-stone-600 text-[10px] font-black uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} PIZZA KING KARACHI • THE REAL CHARCOAL TASTE.</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Seed data on mount
  useEffect(() => {
    pizzaService.seedInitialData();
  }, []);

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const getItemKey = (i: CartItem) => `${i.id}-${i.size}-${[...(i.extras || [])].sort().join(',')}`;
      const uniqueKey = getItemKey(item);
      const existingIndex = prev.findIndex(i => getItemKey(i) === uniqueKey);
      
      if (existingIndex > -1) {
        const newCart = [...prev];
        newCart[existingIndex] = { 
          ...newCart[existingIndex], 
          quantity: newCart[existingIndex].quantity + item.quantity 
        };
        return newCart;
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (uniqueId: string) => {
    const getItemKey = (i: CartItem) => `${i.id}-${i.size}-${[...(i.extras || [])].sort().join(',')}`;
    setCart(prev => prev.filter(item => getItemKey(item) !== uniqueId));
  };

  const updateQuantity = (uniqueId: string, delta: number) => {
    const getItemKey = (i: CartItem) => `${i.id}-${i.size}-${[...(i.extras || [])].sort().join(',')}`;
    setCart(prev => prev.map(item => {
      if (getItemKey(item) === uniqueId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard/*" element={<AdminDashboard />} />
          </Routes>
        </MainLayout>
      </Router>
    </CartContext.Provider>
  );
}

