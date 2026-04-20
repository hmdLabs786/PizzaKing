import { motion } from 'motion/react';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 bg-brand-dark min-h-screen text-brand-ink">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-16 md:mb-20">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-black uppercase italic mb-6 leading-tight text-white"
          >
            Find the <br /> <span className="text-brand-red">Ozman-abad</span>
          </motion.h1>
          <p className="text-stone-500 text-lg font-medium leading-relaxed border-l-2 border-stone-800 pl-8 max-w-2xl">
            Have questions for the King? Visit us in Nazimabad or reach out through the channels below. We are always ready to serve.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          {/* Contact Info */}
          <div className="space-y-6 sm:space-y-8">
            <div className="p-8 sm:p-10 pizza-card rounded-[2rem] sm:rounded-[2.5rem] flex flex-col sm:flex-row items-start gap-6 sm:gap-8 group hover:border-brand-red transition-all">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-stone-900 rounded-2xl flex items-center justify-center shrink-0 border border-stone-800 group-hover:bg-warm group-hover:text-stone-950 transition-all">
                <MapPin className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <span className="text-stone-600 text-[10px] font-black uppercase tracking-widest block mb-1">Our Spot</span>
                <h3 className="text-xl font-black uppercase italic mb-2 tracking-tight">Nazimabad No. 3</h3>
                <p className="text-stone-500 text-sm font-medium">Karachi, Pakistan - 74600</p>
              </div>
            </div>

            <div className="p-8 sm:p-10 pizza-card rounded-[2rem] sm:rounded-[2.5rem] flex flex-col sm:flex-row items-start gap-6 sm:gap-8 group hover:border-brand-red transition-all">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-stone-900 rounded-2xl flex items-center justify-center shrink-0 border border-stone-800 group-hover:bg-warm group-hover:text-stone-950 transition-all">
                <Phone className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <span className="text-stone-600 text-[10px] font-black uppercase tracking-widest block mb-1">Direct Call</span>
                <h3 className="text-xl font-black uppercase italic mb-2 tracking-tight">+92 21 3456 7890</h3>
                <p className="text-stone-500 text-sm font-medium">Available 11:00 AM - 02:00 AM Daily</p>
              </div>
            </div>

            <div className="p-8 sm:p-10 pizza-card rounded-[2rem] sm:rounded-[2.5rem] flex flex-col sm:flex-row items-start gap-6 sm:gap-8 group hover:border-brand-red transition-all">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-stone-900 rounded-2xl flex items-center justify-center shrink-0 border border-stone-800 group-hover:bg-warm group-hover:text-stone-950 transition-all">
                <Mail className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <span className="text-stone-600 text-[10px] font-black uppercase tracking-widest block mb-1">Electronic Mail</span>
                <h3 className="text-xl font-black uppercase italic mb-2 tracking-tight text-brand-ink">hello@pizzaking.pk</h3>
                <p className="text-stone-500 text-sm font-medium">Response within 24 hours.</p>
              </div>
            </div>
          </div>

          {/* Form / Map Placeholder */}
          <div className="pizza-card rounded-[3rem] overflow-hidden relative min-h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14472.935874251125!2d67.01804795!3d24.9242!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f90158bd1d5%3A0x1543229adbc637c!2sNazimabad%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1708420000000!5m2!1sen!2s" 
              className="w-full h-full border-0 grayscale invert contrast-[1.2] opacity-50"
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-[20px] border-stone-900/40"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
