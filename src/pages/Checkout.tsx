import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Truck, MapPin, Phone, User, ArrowRight, Pizza as PizzaIcon, Loader2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../App.tsx';
import { orderService } from '../services/orderService.ts';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const getUniqueId = (item: any) => `${item.id}-${item.size}-${item.extras.sort().join(',')}`;

  if (cart.length === 0 && !success) {
    navigate('/menu');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
       alert("Please fill in all delivery details.");
       return;
    }
    setLoading(true);

    try {
      await orderService.placeOrder({
        customerName: form.name,
        phone: form.phone,
        address: form.address,
        items: cart,
        total: cartTotal
      });
      
      setSuccess(true);
      clearCart();
    } catch (error) {
      console.error(error);
      alert("Something went wrong with the King's kitchen. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center px-4 bg-brand-dark">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[4rem] shadow-2xl text-center max-w-xl border-8 border-stone-100 overflow-hidden relative"
        >
          <div className="absolute top-0 left-0 w-full h-4 bg-brand-red"></div>
          <div className="w-24 h-24 bg-green-100 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-sm">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-5xl font-display font-black uppercase mb-4 italic text-stone-950 tracking-tight">Bismillah!</h1>
          <h2 className="text-xl font-bold mb-4 text-stone-800">Your King Feast is Confirmed</h2>
          <p className="text-stone-500 mb-10 leading-relaxed font-medium">
            Rider is warming up his engine in Nazimabad. Expect your charcoal-fired pizzas within <span className="text-brand-red font-black">30-45 minutes</span>.
          </p>
          <div className="bg-stone-50 p-8 rounded-[2.5rem] text-left mb-10 border border-stone-200">
            <h4 className="font-black text-xs uppercase tracking-[0.2em] flex items-center gap-2 mb-6 text-stone-400">
              <Truck className="w-4 h-4 text-brand-red" /> Delivery Dispatch
            </h4>
            <div className="space-y-4">
               <div>
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest block">Recipient</label>
                  <p className="text-sm font-black uppercase truncate">{form.name}</p>
               </div>
               <div>
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest block">Contact</label>
                  <p className="text-sm font-black uppercase truncate">{form.phone}</p>
               </div>
               <div>
                  <label className="text-[10px] font-black uppercase text-stone-400 tracking-widest block">Nazimabad Zone</label>
                  <p className="text-xs font-bold text-stone-500 uppercase tracking-tight line-clamp-2">{form.address}</p>
               </div>
            </div>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="w-full py-6 bg-stone-950 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs hover:bg-brand-red transition-all shadow-xl flex items-center justify-center gap-4 group"
          >
            Back to Kingdom <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-brand-dark min-h-screen text-brand-ink">
      <div className="container mx-auto px-4 max-w-6xl relative overflow-hidden sm:overflow-visible">
        <div className="absolute -top-10 -left-10 sm:-top-20 sm:-left-20 text-[10rem] sm:text-[20rem] font-black text-stone-900 opacity-20 pointer-events-none uppercase">KING</div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-black uppercase italic mb-10 sm:mb-16 border-b border-stone-800 pb-8 sm:pb-12 relative z-10 text-white">
          Final <span className="text-brand-red">Audit</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 relative z-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-12 order-2 lg:order-1">
            <div className="bg-stone-900 p-8 md:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-2xl border border-stone-800 space-y-10">
              <h3 className="text-2xl sm:text-3xl font-display font-black uppercase italic flex items-center gap-4 mb-4 text-white">
                <User className="w-8 h-8 text-brand-red" /> Personnel
              </h3>
              
              <div className="space-y-6 sm:space-y-8">
                <div>
                  <label className="block text-[10px] font-black text-stone-500 mb-3 uppercase tracking-[0.3em]">Full Name / Identity</label>
                  <input 
                    required
                    type="text" 
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. ARSALAN AHMED"
                    className="w-full px-6 sm:px-8 py-5 sm:py-6 bg-stone-950 rounded-2xl sm:rounded-[2rem] border border-stone-800 focus:border-brand-red outline-none transition-all font-black uppercase tracking-widest text-xs text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-[10px] font-black text-stone-500 mb-3 uppercase tracking-[0.3em]">Direct Phone (Karachi)</label>
                  <input 
                    required
                    type="tel" 
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="03XX XXXXXXX"
                    className="w-full px-6 sm:px-8 py-5 sm:py-6 bg-stone-950 rounded-2xl sm:rounded-[2rem] border border-stone-800 focus:border-brand-red outline-none transition-all font-black uppercase tracking-widest text-xs text-white"
                  />
                </div>

                 <div>
                  <label className="block text-[10px] font-black text-stone-500 mb-3 uppercase tracking-[0.3em]">Drop Spot / Landmarks</label>
                  <textarea 
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Flat/House #, Street name, Near Landmark in Nazimabad..."
                    rows={4}
                    className="w-full px-6 sm:px-8 py-5 sm:py-6 bg-stone-950 rounded-2xl sm:rounded-[2rem] border border-stone-800 focus:border-brand-red outline-none transition-all resize-none font-black tracking-tight text-xs text-white"
                  />
                </div>
              </div>
            </div>

            <div className="bg-stone-900 p-8 md:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] shadow-2xl border border-stone-800">
               <h3 className="text-2xl sm:text-3xl font-display font-black uppercase italic flex items-center gap-4 mb-10 text-white">
                <MapPin className="w-8 h-8 text-brand-red" /> Settlement
              </h3>
              <div className="p-6 sm:p-8 bg-brand-red/5 border-2 border-brand-red/20 rounded-2xl sm:rounded-[2.5rem] flex items-center justify-between group cursor-pointer lg:cursor-default">
                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-4 border-stone-800 flex items-center justify-center group-hover:border-brand-red transition-all">
                    <div className="w-2 h-2 sm:w-3 sm:h-3 bg-brand-red rounded-full"></div>
                  </div>
                  <div>
                    <span className="font-black uppercase tracking-[0.2em] text-xs text-white block mb-1">Cash on Delivery</span>
                    <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest">Pay in PKR at doorstep</span>
                  </div>
                </div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-stone-950 rounded-xl sm:rounded-2xl flex items-center justify-center text-brand-orange shadow-inner">
                   <Truck className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
              </div>
            </div>
          </form>

          {/* Cart items preview */}
          <div className="order-1 lg:order-2">
            <div className="bg-white text-stone-950 p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[4rem] shadow-2xl lg:sticky lg:top-32 overflow-hidden border-8 border-stone-100/50">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-red/10 blur-[80px] pointer-events-none"></div>
              
              <div className="flex justify-between items-center mb-8 sm:mb-12">
                <h3 className="text-3xl sm:text-4xl font-display font-black uppercase italic tracking-tight">Summary</h3>
                <ShoppingBag className="w-8 h-8 text-stone-200" />
              </div>

              <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12 max-h-[300px] sm:max-h-[350px] overflow-y-auto pr-2 sm:pr-4 custom-scrollbar">
                {cart.map(item => (
                  <div key={getUniqueId(item)} className="p-5 sm:p-6 bg-stone-50 rounded-2xl sm:rounded-[2rem] border border-stone-100 group hover:border-brand-red/30 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <span className="bg-stone-950 text-white text-[10px] font-black w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0">{item.quantity}</span>
                        <h4 className="text-xs sm:text-sm font-black uppercase tracking-widest truncate max-w-[120px] sm:max-w-[150px]">{item.name}</h4>
                      </div>
                      <span className="text-xs sm:text-sm font-black text-brand-red">Rs. {item.price * item.quantity}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       <span className="px-3 py-1 bg-white text-[9px] font-black uppercase tracking-widest rounded-lg border border-stone-200 underline decoration-brand-red decoration-2">{item.size}</span>
                       {item.extras.map(e => (
                         <span key={e} className="px-3 py-1 bg-white text-[9px] font-black uppercase tracking-widest rounded-lg border border-stone-200 opacity-60">{e}</span>
                       ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4 mb-10 sm:mb-12 pt-8 sm:pt-10 border-t-2 border-stone-100">
                <div className="flex justify-between text-stone-400 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em]">
                  <span>Pre-tax Subtotal</span>
                  <span className="text-stone-950">Rs. {cartTotal}</span>
                </div>
                <div className="flex justify-between text-stone-400 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em]">
                  <span>Service Fee</span>
                  <span className="text-stone-950">Rs. 0</span>
                </div>
                <div className="flex justify-between items-end pt-5 sm:pt-6 border-t border-stone-50 mt-4">
                   <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-brand-red">Final Amount</span>
                   <div className="text-right">
                     <span className="text-4xl sm:text-5xl font-display font-black text-stone-950 tracking-tighter">Rs. {cartTotal}</span>
                     <p className="text-[9px] sm:text-[10px] font-black text-stone-400 uppercase tracking-widest mt-1">Inclusive of all local taxes</p>
                   </div>
                </div>
              </div>

              <button 
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-6 sm:py-8 bg-stone-950 text-white rounded-[2rem] sm:rounded-[2.5rem] font-black uppercase text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.2em] hover:bg-brand-red transition-all shadow-2xl flex items-center justify-center gap-4 sm:gap-6 active:scale-95 disabled:opacity-50 relative overflow-hidden group/btn"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : <>Send Order To Kitchen <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-1 transition-transform" /></>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
