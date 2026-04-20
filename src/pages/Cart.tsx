import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, Pizza as PizzaIcon, ShoppingBag, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../App.tsx';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  const getUniqueId = (item: any) => `${item.id}-${item.size}-${item.extras.sort().join(',')}`;

  if (cart.length === 0) {
    return (
      <div className="min-h-[80vh] pt-32 flex flex-col items-center justify-center text-center px-4 bg-brand-dark text-brand-ink">
        <div className="bg-stone-900 p-10 rounded-[2.5rem] mb-12 border border-stone-800">
          <ShoppingBag className="w-20 h-20 text-brand-red" />
        </div>
        <h1 className="text-5xl font-display font-black uppercase italic mb-6">Your Cart is <span className="text-stone-500">Empty</span></h1>
        <p className="text-stone-500 mb-12 max-w-sm font-medium leading-relaxed">
          It looks like you haven't added any pizzas to your cart yet. Let's change that!
        </p>
        <Link to="/menu" className="px-10 py-5 bg-warm text-stone-950 rounded-full font-black uppercase text-sm tracking-widest hover:scale-105 transition-all shadow-xl flex items-center gap-2">
          Browse Menu <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-brand-dark min-h-screen text-brand-ink">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col sm:flex-row items-baseline gap-4 sm:gap-6 mb-12 sm:mb-16 border-b border-stone-800 pb-8">
          <h1 className="text-5xl sm:text-6xl font-display font-black uppercase italic leading-none text-white">Your <span className="text-brand-red">Orders</span></h1>
          <span className="text-[10px] font-black uppercase tracking-widest text-stone-500 bg-stone-900 px-4 py-2 rounded-lg border border-stone-800">
            {cart.length} Unique Selections
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => {
              const uId = getUniqueId(item);
              return (
                <motion.div 
                  key={uId}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex flex-col sm:flex-row gap-8 p-8 pizza-card rounded-[2.5rem] group relative overflow-hidden"
                >
                  <div className="w-full sm:w-32 h-32 overflow-hidden rounded-2xl shrink-0 transition-all duration-500">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                          <h3 className="text-2xl font-black uppercase italic group-hover:text-brand-red transition-colors">{item.name}</h3>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="px-2 py-1 bg-stone-900 text-brand-red text-[10px] font-black uppercase tracking-widest rounded-lg border border-brand-red/20">{item.size}</span>
                            {item.extras.map(e => (
                              <span key={e} className="px-2 py-1 bg-stone-900 text-stone-500 text-[10px] font-black uppercase tracking-widest rounded-lg border border-stone-800">{e}</span>
                            ))}
                          </div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(uId)}
                        className="p-3 text-stone-600 hover:text-brand-red hover:bg-brand-red/10 rounded-xl transition-all border border-stone-800"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-8">
                      <div className="flex items-center gap-6 bg-stone-950 rounded-2xl px-4 py-2 border border-stone-800">
                        <button 
                          onClick={() => updateQuantity(uId, -1)}
                          className="text-stone-500 hover:text-white transition-all p-1"
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="font-black text-xl w-8 text-center">{item.quantity}</span>
                        <button 
                           onClick={() => updateQuantity(uId, 1)}
                          className="text-stone-500 hover:text-white transition-all p-1"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="text-right">
                          <span className="text-stone-600 text-[10px] uppercase font-black tracking-widest block">Unit Price: Rs. {item.price}</span>
                          <span className="font-black text-2xl">Rs. {item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-stone-900 p-10 rounded-[2.5rem] border border-stone-800 sticky top-32 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-warm/5 blur-3xl pointer-events-none"></div>
              <h2 className="text-2xl font-black uppercase italic mb-8 border-b border-stone-800 pb-4">Check Out Info</h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex justify-between items-center">
                  <span className="text-stone-500 text-xs font-black uppercase tracking-widest">Order Subtotal</span>
                  <span className="font-black">Rs. {cartTotal}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-500 text-xs font-black uppercase tracking-widest">Delivery Task</span>
                  <span className="text-brand-orange font-black uppercase tracking-widest text-[10px] bg-brand-orange/10 px-3 py-1 rounded">FREE</span>
                </div>
                <div className="pt-8 border-t border-stone-800">
                    <span className="text-stone-500 text-xs font-black uppercase tracking-widest block mb-2">Total Amount</span>
                    <span className="text-5xl font-display font-black text-brand-red italic">Rs. {cartTotal}</span>
                </div>
              </div>

              <div className="mb-10 text-stone-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-3">
                <Truck className="w-4 h-4 text-brand-red" />
                <span>Nazimabad Express: 30-40 MIN</span>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full py-6 bg-warm text-stone-950 rounded-2xl font-black uppercase text-sm tracking-widest hover:scale-105 transition-all shadow-2xl flex items-center justify-between px-8"
              >
                <span>Checkout</span> <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
