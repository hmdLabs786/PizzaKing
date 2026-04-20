import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Search, Filter, Loader2, Star, Plus } from 'lucide-react';
import { pizzaService } from '../services/pizzaService.ts';
import { Pizza } from '../types.ts';
import { useCart } from '../App.tsx';
import PizzaModal from '../components/PizzaModal.tsx';

export default function Menu() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await pizzaService.getPizzas();
        setPizzas(data);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const categories = ['All', 'Chicken', 'Special', 'Veggie'];
  
  const filteredPizzas = pizzas.filter(pizza => {
    const matchesCategory = category === 'All' || pizza.category === category;
    const matchesSearch = pizza.name.toLowerCase().includes(searchTerm.toLowerCase());
    const hasImage = !!pizza.image && pizza.image.trim() !== '';
    return matchesCategory && matchesSearch && hasImage;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-brand-red animate-spin" />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-brand-dark min-h-screen">
      <div className="container mx-auto px-4">
        <div className="mb-16 md:mb-20 text-left max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-black uppercase italic mb-6 leading-tight text-white"
          >
            The Full <br /> <span className="text-brand-red">Lineup</span>
          </motion.h1>
          <p className="text-stone-500 text-lg font-medium leading-relaxed border-l-2 border-stone-800 pl-8">
            From the streets of Nazimabad to your doorstep. Choose your favorite flavor crafted with passion and pure Karachi spirit.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-8 items-center justify-between mb-20">
          <div className="flex gap-4 p-2 bg-stone-900 rounded-2xl border border-stone-800 overflow-x-auto max-w-full no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  category === cat 
                    ? 'bg-warm text-stone-950 shadow-xl' 
                    : 'text-stone-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-600 w-5 h-5" />
            <input 
              type="text" 
              placeholder="FIND YOUR PIZZA..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-5 bg-stone-900 rounded-2xl border border-stone-800 focus:border-brand-red outline-none shadow-sm transition-all text-sm font-bold uppercase tracking-widest text-white placeholder:text-stone-700"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPizzas.map((pizza) => (
              <motion.div
                layout
                key={pizza.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group pizza-card rounded-[2.5rem] overflow-hidden hover:border-brand-red transition-all duration-500 flex flex-col h-full"
              >
                <div className="relative aspect-[4/3] overflow-hidden transition-all duration-700">
                  <img 
                    src={pizza.image} 
                    alt={pizza.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-1.5 bg-stone-950 text-[10px] font-black uppercase tracking-[0.2em] text-brand-red border border-brand-red/30 rounded-lg">
                      {pizza.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-black uppercase italic group-hover:text-brand-red transition-colors">{pizza.name}</h3>
                  </div>
                  <p className="text-stone-500 text-sm font-medium mb-8 line-clamp-2 leading-relaxed flex-grow">
                    {pizza.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-stone-800">
                    <div className="flex flex-col">
                      <span className="text-stone-600 text-[10px] font-black uppercase tracking-widest">Starting Price</span>
                      <span className="text-xl font-black text-white">Rs. {pizza.price}</span>
                    </div>
                    <button 
                      onClick={() => setSelectedPizza(pizza)}
                      className="w-12 h-12 rounded-full bg-stone-900 border border-stone-800 text-white flex items-center justify-center font-black hover:bg-warm hover:text-stone-950 transition-all active:scale-90 group/btn"
                    >
                      <Plus className="w-6 h-6 group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredPizzas.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No pizzas found matching your search.</p>
          </div>
        )}
      </div>

      <PizzaModal 
        pizza={selectedPizza}
        onClose={() => setSelectedPizza(null)}
        onAddToCart={addToCart}
      />
    </div>
  );
}
