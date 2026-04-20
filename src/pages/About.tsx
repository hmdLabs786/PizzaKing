import { motion } from 'motion/react';
import { ArrowRight, Star, Heart, Clock, Coffee, Shield, Award, Users, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-20 bg-brand-dark min-h-screen text-brand-ink overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl relative">
        {/* Decorative Background Text */}
        <div className="absolute -top-40 -right-40 text-[20rem] font-black text-stone-900 opacity-20 pointer-events-none select-none">
          KING
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-brand-red font-black uppercase tracking-[0.3em] text-xs mb-6 block">The Legend of PK</span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-black uppercase italic mb-8 leading-tight text-white">
              A Karachi <br /> <span className="text-brand-red">Culinary</span> <br /> Revolution
            </h1>
            <p className="text-stone-500 text-lg font-medium leading-relaxed mb-8 border-l-2 border-stone-800 pl-8">
              Founded in the buzzing heart of Nazimabad No. 3, Pizza King wasn't just another eatery. It was born from a singular obsession: to create a pizza that spoke the language of Karachi—bold, smokey, and unapologetic.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <span className="block text-4xl sm:text-5xl font-black text-white italic mb-1">2010</span>
                <span className="text-stone-600 text-[10px] font-black uppercase tracking-widest">Small Stall Beginnings</span>
              </div>
              <div>
                <span className="block text-4xl sm:text-5xl font-black text-white italic mb-1">12k+</span>
                <span className="text-stone-600 text-[10px] font-black uppercase tracking-widest">Pizzas per Week</span>
              </div>
            </div>
            <motion.div 
               whileHover={{ x: 10 }}
               className="inline-flex items-center gap-4 text-brand-red font-black uppercase tracking-widest text-sm cursor-pointer"
            >
              Explore our process <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="pizza-card p-4 sm:p-6 rounded-[2.5rem] sm:rounded-[4rem] overflow-hidden relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&q=80&w=800" 
              alt="Pizza King Story" 
              className="w-full h-[400px] sm:h-[600px] object-cover rounded-[2rem] sm:rounded-[3.5rem] transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 to-transparent flex items-end p-8 sm:p-12">
               <p className="text-white font-bold italic text-lg sm:text-xl">The first oven we ever built, still standing in Nazimabad.</p>
            </div>
          </motion.div>
        </div>

        {/* Philosophy Section */}
        <div className="mb-32">
          <div className="text-center mb-16 md:mb-20">
            <span className="text-brand-red font-black uppercase tracking-[0.3em] text-xs mb-4 block">Our DNA</span>
            <h2 className="text-4xl sm:text-5xl font-display font-black uppercase italic text-white">Why we do <span className="text-stone-500">it</span></h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: 'Global Tech, Local Soul', desc: 'We take Italian dough techniques and marry them with ancient charcoal firing methods unique to the sub-continent.' },
              { icon: Shield, title: 'Ingredient Integrity', desc: 'If it isnt premium, it isnt in the kitchen. We handpick our dairy and spices every single morning.' },
              { icon: Users, title: 'Community First', desc: 'Pizza King is more than a restaurant; its a Nazimabad landmark where families have gathered for generations.' }
            ].map((phil, i) => (
              <div key={i} className="p-10 sm:p-12 bg-stone-900 border border-stone-800 rounded-[2.5rem] sm:rounded-[3.rem] hover:border-brand-red transition-all group">
                <phil.icon className="w-10 h-10 sm:w-12 sm:h-12 text-brand-red mb-8 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl sm:text-2xl font-black uppercase italic mb-4 text-white">{phil.title}</h3>
                <p className="text-stone-500 font-medium text-sm leading-relaxed">{phil.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline SECTION */}
        <div className="bg-stone-950 p-8 sm:p-12 md:p-20 rounded-[2.5rem] sm:rounded-[4rem] border border-stone-900 mb-32 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,20,147,0.05)_0%,transparent_70%)]"></div>
           <div className="relative z-10">
             <h2 className="text-4xl sm:text-5xl font-display font-black uppercase italic mb-12 sm:mb-16 text-center text-white">Our <span className="text-brand-red">Journey</span></h2>
             
             <div className="space-y-12 sm:space-y-16">
               {[
                 { year: '2010', event: 'The first brick oven is fired up in a small corner shop.' },
                 { year: '2014', event: 'King Tikka becomes Karachi’s most ordered pizza.' },
                 { year: '2018', event: 'Flagship branch opens with a 24/7 live kitchen.' },
                 { year: '2024', event: 'Voted Best Local Pizza Brand in Nazimabad for the 5th year in a row.' }
               ].map((item, i) => (
                 <div key={i} className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                   <span className="text-4xl sm:text-5xl font-black italic text-brand-red/30 w-full sm:w-40 shrink-0">{item.year}</span>
                   <div className="pt-2 sm:pt-4 border-l-2 border-stone-800 pl-8 sm:pl-12">
                     <p className="text-lg sm:text-xl font-bold text-stone-300 italic">{item.event}</p>
                   </div>
                 </div>
               ))}
             </div>
           </div>
        </div>

        {/* Quote Section */}
        <div className="max-w-4xl mx-auto text-center px-4">
           <Star className="w-10 h-10 sm:w-12 sm:h-12 text-brand-red mx-auto mb-8 animate-pulse" />
           <p className="text-2xl sm:text-3xl md:text-4xl font-display font-black uppercase italic text-white mb-10 leading-tight">
             "At the end of the day, we aren't just selling slices. We are serving a piece of Karachi’s vibrant heart."
           </p>
           <span className="text-stone-600 text-[10px] sm:text-xs font-black uppercase tracking-[0.3em]">— THE FOUNDER, NAZIMABAD</span>
        </div>
      </div>
    </div>
  );
}
