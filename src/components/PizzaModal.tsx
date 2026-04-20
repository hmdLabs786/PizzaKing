import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingCart, Check } from 'lucide-react';
import { Pizza, CartItem } from '../types.ts';

interface PizzaModalProps {
  pizza: Pizza | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

const SIZES = [
  { name: 'Small', addon: 0 },
  { name: 'Medium', addon: 300 },
  { name: 'Large', addon: 600 },
] as const;

const EXTRAS = [
  { name: 'Extra Cheese', price: 150 },
  { name: 'Dip Sauce', price: 50 },
  { name: 'Chilli Flakes', price: 0 },
  { name: 'Garlic Powder', price: 0 },
  { name: 'Jalapenos', price: 80 },
];

export default function PizzaModal({ pizza, onClose, onAddToCart }: PizzaModalProps) {
  const [size, setSize] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  if (!pizza) return null;

  const currentSizeAddon = SIZES.find(s => s.name === size)?.addon || 0;
  const extrasTotal = selectedExtras.reduce((acc, extraName) => {
    const extra = EXTRAS.find(e => e.name === extraName);
    return acc + (extra?.price || 0);
  }, 0);

  const finalPrice = pizza.price + currentSizeAddon + extrasTotal;

  const toggleExtra = (name: string) => {
    setSelectedExtras(prev => 
      prev.includes(name) ? prev.filter(e => e !== name) : [...prev, name]
    );
  };

  const handleAddToCart = () => {
    onAddToCart({
      id: pizza.id,
      name: pizza.name,
      price: finalPrice,
      quantity: quantity,
      size: size,
      extras: selectedExtras,
      image: pizza.image
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl bg-brand-dark border border-stone-800 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white hover:bg-brand-red transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Image */}
          <div className="md:w-1/2 h-64 md:h-auto">
            <img 
              src={pizza.image} 
              alt={pizza.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right: Content */}
          <div className="md:w-1/2 p-10 flex flex-col max-h-[80vh] overflow-y-auto custom-scrollbar">
            <div className="mb-8">
              <span className="text-brand-red font-black uppercase tracking-widest text-xs mb-2 block">{pizza.category}</span>
              <h2 className="text-4xl font-display font-black uppercase italic text-white mb-2">{pizza.name}</h2>
              <p className="text-stone-500 font-medium leading-relaxed">{pizza.description}</p>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 mb-4">Select Size</h3>
              <div className="flex gap-4">
                {SIZES.map((s) => (
                  <button
                    key={s.name}
                    onClick={() => setSize(s.name)}
                    className={`flex-1 py-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 ${
                      size === s.name 
                        ? 'border-brand-red bg-brand-red/5' 
                        : 'border-stone-800 bg-stone-900/50 text-stone-500 hover:border-stone-700'
                    }`}
                  >
                    <span className="font-black uppercase tracking-widest text-xs">{s.name}</span>
                    <span className="text-[10px] opacity-70">+{s.addon}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div className="mb-10">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-500 mb-6 border-b border-stone-800 pb-2">King's Add-ons</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EXTRAS.map((extra) => {
                  const isSelected = selectedExtras.includes(extra.name);
                  return (
                    <button
                      key={extra.name}
                      onClick={() => toggleExtra(extra.name)}
                      className={`p-5 rounded-2xl border-2 flex items-center justify-between transition-all group/extra ${
                        isSelected
                          ? 'border-brand-red bg-brand-red/5 text-white shadow-lg'
                          : 'border-stone-800 bg-stone-900/40 text-stone-500 hover:border-stone-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                         <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                           isSelected ? 'bg-brand-red border-brand-red' : 'border-stone-700'
                         }`}>
                           {isSelected && <Check className="w-3 h-3 text-stone-950 stroke-[4px]" />}
                         </div>
                         <span className={`text-xs font-black uppercase tracking-widest transition-colors ${isSelected ? 'text-white' : 'group-hover/extra:text-stone-300'}`}>
                           {extra.name}
                         </span>
                      </div>
                      {extra.price > 0 && (
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
                          isSelected ? 'bg-brand-red text-stone-950' : 'bg-stone-800 text-stone-400'
                        }`}>
                          +Rs. {extra.price}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity and Action */}
            <div className="mt-auto pt-8 border-t border-stone-800 flex items-center justify-between gap-6">
              <div className="flex items-center gap-6 bg-stone-900 rounded-2xl px-6 py-3 border border-stone-800">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-stone-500 hover:text-white"><Minus /></button>
                <span className="font-black text-xl text-white w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="text-stone-500 hover:text-white"><Plus /></button>
              </div>

              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-warm text-stone-950 py-5 rounded-2xl font-black uppercase text-sm tracking-widest shadow-xl flex justify-between px-8 group overflow-hidden relative"
              >
                <span className="relative z-10">Add {quantity} to Cart</span>
                <span className="relative z-10 italic">Rs. {finalPrice * quantity}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
