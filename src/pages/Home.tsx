import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Heart, Pizza as PizzaIcon, MapPin, Truck, Plus, Check, Award, Utensils } from 'lucide-react';
import { pizzaService } from '../services/pizzaService.ts';
import { Pizza } from '../types.ts';
import { useCart } from '../App.tsx';
import PizzaModal from '../components/PizzaModal.tsx';

export default function Home() {
  const [featuredPizzas, setFeaturedPizzas] = useState<Pizza[]>([]);
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetch = async () => {
      const data = await pizzaService.getPizzas();
      // Filter for only those with images and are available
      const validPizzas = data.filter(p => !!p.image && p.image.trim() !== '' && p.available);
      setFeaturedPizzas(validPizzas.slice(0, 3));
    };
    fetch();
  }, []);

  return (
    <div className="flex flex-col bg-brand-dark text-brand-ink">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-stone-950">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent"></div>
        </div>
        
        <div className="relative container mx-auto px-4 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl"
          >
            <span className="inline-block px-4 py-2 bg-stone-900 text-brand-red rounded-lg text-sm font-black tracking-widest uppercase mb-8 border border-stone-800">
              Nazimabad - Karachi
            </span>
            <h1 className="text-giant mb-8 sm:mb-12">
              THE KING <br />
              OF <span className="text-brand-red italic">NAZIMABAD</span>
            </h1>
            <div className="flex flex-wrap gap-4 sm:gap-6 items-center">
              <Link to="/menu" className="w-full sm:w-auto px-10 py-5 bg-warm text-stone-950 rounded-full font-black uppercase text-sm tracking-widest hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-2">
                Order Now <ArrowRight className="w-5 h-5" />
              </Link>
              <span className="hidden sm:block text-stone-500 font-bold italic text-lg border-l-2 border-stone-800 pl-6">
                Karachi's original <br /> charcoal-fired flavors.
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Section */}
      <section className="py-32 bg-brand-dark overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-8">
            <div>
              <span className="text-brand-red font-black uppercase tracking-[0.2em] text-xs">Featured Selection</span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase italic mt-4">Voted #1 in <span className="text-stone-500">KHI</span></h2>
            </div>
            <Link to="/menu" className="bg-stone-900 border border-stone-800 px-8 py-4 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-stone-800 transition-all w-full sm:w-auto text-center">
              Full Menu &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPizzas.map((pizza, i) => (
              <motion.div 
                key={pizza.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`pizza-card rounded-[2.5rem] overflow-hidden hover:border-brand-red transition-all duration-500 flex flex-col group ${i === 1 ? 'border-brand-red/30 bg-brand-red/5' : ''}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden transition-all duration-700">
                  <img src={pizza.image} alt={pizza.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  {i === 1 && (
                    <div className="absolute top-6 right-6">
                      <span className="bg-warm text-[10px] px-4 py-2 rounded-xl text-stone-950 font-black uppercase tracking-widest shadow-xl">Chef's Choice</span>
                    </div>
                  )}
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-black uppercase italic mb-2 group-hover:text-brand-red transition-all">{pizza.name}</h3>
                  <p className="text-stone-500 text-sm font-medium mb-8 leading-relaxed line-clamp-2">{pizza.description}</p>
                  
                  <div className="pt-8 border-t border-stone-800 flex justify-between items-center mt-auto">
                    <div className="flex flex-col">
                      <span className="text-stone-500 text-[10px] uppercase font-black tracking-widest">Starting Price</span>
                      <span className="text-2xl font-black">Rs. {pizza.price}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedPizza(pizza)}
                      className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 text-white flex items-center justify-center font-black text-xl hover:bg-warm hover:text-stone-950 transition-all group/btn"
                    >
                      <Plus className="w-6 h-6 group-hover/btn:rotate-90 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail: The Secret Section */}
      <section className="py-32 bg-stone-950 border-t border-stone-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="pizza-card p-4 rounded-[2.5rem] sm:rounded-[4rem] rotate-3 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1555072956-7758afb20e8f?auto=format&fit=crop&q=80&w=800" 
                  alt="Dough Making" 
                  className="w-full h-64 sm:h-auto object-cover rounded-[1.5rem] sm:rounded-[3rem] transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 bg-warm p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] text-stone-950 shadow-2xl hidden sm:block max-w-[200px] sm:max-w-xs">
                < Award className="w-6 h-6 sm:w-8 sm:h-8 mb-4 " />
                <h4 className="text-xl sm:text-2xl font-black uppercase italic mb-2">Gold Standard</h4>
                <p className="text-[10px] sm:text-sm font-bold opacity-70">Over 10 years of perfected charcoal firing techniques.</p>
              </div>
            </motion.div>

            <div>
              <span className="text-brand-red font-black uppercase tracking-[0.3em] text-xs mb-6 block">The Secret</span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-black uppercase italic mb-8 leading-tight text-white">Hand Crafted <br /> <span className="text-brand-red">Fire Fired</span></h2>
              <div className="space-y-6 sm:space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-stone-900 rounded-xl flex items-center justify-center shrink-0 border border-stone-800 text-brand-red">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase italic text-white mb-2">Age-Old Dough Recipe</h4>
                    <p className="text-stone-500 font-medium leading-relaxed">Our sourdough is fermented for 24 hours, ensuring a light, crispy crust that doesn't just taste good—it feels good.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-stone-900 rounded-xl flex items-center justify-center shrink-0 border border-stone-800 text-brand-red">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase italic text-white mb-2">Karachi's Signature Spices</h4>
                    <p className="text-stone-500 font-medium leading-relaxed">We don't use generic powders. Our masalas are ground weekly by local artisans in Nazimabad.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-stone-900 rounded-xl flex items-center justify-center shrink-0 border border-stone-800 text-brand-red">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase italic text-white mb-2">Charcoal Smoked</h4>
                    <p className="text-stone-500 font-medium leading-relaxed">The unique smokey flavor you love comes from real charcoal embers. No artificial liquid smoke ever.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-b border-stone-800">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-800">
          <div className="p-10 md:p-16 flex flex-col items-center text-center group hover:bg-stone-900/50 transition-all">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-stone-900 rounded-3xl flex items-center justify-center mb-8 border border-stone-800 group-hover:bg-warm group-hover:text-stone-950 transition-all">
              <Truck className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Express Delivery</h3>
            <p className="text-stone-500 text-sm font-medium max-w-xs">Under 30 Minutes across all of Nazimabad. Guaranteed or 10% off your next King order.</p>
          </div>
          <div className="p-10 md:p-16 flex flex-col items-center text-center group hover:bg-stone-900/50 transition-all">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-stone-900 rounded-3xl flex items-center justify-center mb-8 border border-stone-800 group-hover:bg-warm group-hover:text-stone-950 transition-all">
              <Heart className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Pure Ingredients</h3>
            <p className="text-stone-500 text-sm font-medium max-w-xs">100% Certified local meat and premium imported mozzarella. No fillers, purely for flavor.</p>
          </div>
          <div className="p-10 md:p-16 flex flex-col items-center text-center group hover:bg-stone-900/50 transition-all">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-stone-900 rounded-3xl flex items-center justify-center mb-8 border border-stone-800 group-hover:bg-warm group-hover:text-stone-950 transition-all">
              <Utensils className="w-8 h-8 md:w-10 md:h-10" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Live Kitchen</h3>
            <p className="text-stone-500 text-sm font-medium max-w-xs">Watch your pizza being thrown and baked live at our flagship Nazimabad branch.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-brand-red relative overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-brand-orange/20 rounded-full blur-[100px]"
        />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-black uppercase italic text-stone-950 mb-12">Craving the King's <br /> Best Slice?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <Link to="/menu" className="w-full sm:w-auto px-12 py-6 bg-stone-950 text-white rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-2xl">
              Order Online Now
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-12 py-6 border-2 border-stone-950 text-stone-950 rounded-full font-black uppercase tracking-widest text-sm hover:bg-stone-950 hover:text-white transition-all">
              Find Our Store
            </Link>
          </div>
        </div>
      </section>

      <PizzaModal 
        pizza={selectedPizza}
        onClose={() => setSelectedPizza(null)}
        onAddToCart={addToCart}
      />
    </div>
  );
}
