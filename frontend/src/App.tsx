import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ServicesSlider from './components/ServicesSlider';
import ContactForm from './components/ContactForm';
import Reviews from './components/Reviews';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Film, Scissors, Award, Menu, X, Send, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Услуги', href: '#services' },
    { name: 'О нас', href: '#about' },
    { name: 'Отзывы', href: '#reviews' },
    { name: 'Контакты', href: '#contact' },
  ];

  return (
    <main className="relative min-h-screen bg-black overflow-x-hidden w-full">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-8 flex justify-between items-center mix-blend-difference">
        <div className="text-2xl font-display font-bold tracking-tighter text-white">
          AC<span className="text-brand-gold">.</span>
        </div>
        
        <div className="hidden md:flex gap-12 text-sm font-display uppercase tracking-widest text-white/70">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        <button 
          onClick={() => setIsMenuOpen(true)}
          className="px-6 py-2 border border-white/20 rounded-full text-xs font-display uppercase tracking-widest hover:bg-white hover:text-black transition-all text-white"
        >
          Меню
        </button>
      </nav>

      {/* Side Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-zinc-950 z-[70] p-12 flex flex-col"
            >
              <div className="flex justify-between items-center mb-16">
                <a 
                  href="https://t.me/i14ks" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-brand-gold font-display text-sm uppercase tracking-widest hover:text-white transition-colors"
                >
                  <Send size={16} />
                  Telegram: @i14ks
                </a>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-8 mb-auto">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-4xl md:text-5xl font-display font-bold tracking-tighter hover:text-brand-gold transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              <div className="pt-12 border-t border-white/5">
                <p className="text-xs uppercase tracking-widest text-zinc-500 mb-6">Следите за нами</p>
                <div className="flex gap-6">
                  <a href="#" className="hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
                  <a href="#" className="hover:text-brand-gold transition-colors"><Youtube size={20} /></a>
                  <a href="#" className="hover:text-brand-gold transition-colors"><Linkedin size={20} /></a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Hero />

      {/* Stats Section */}
      <section className="py-12 md:py-24 px-6 border-y border-white/5" id="about">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { icon: Camera, label: 'Фотосессии', value: '500+' },
            { icon: Film, label: 'Видеопроекты', value: '200+' },
            { icon: Scissors, label: 'Монтаж', value: '1k+' },
            { icon: Award, label: 'Награды', value: '12' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-brand-gold/20 transition-colors">
                <stat.icon size={20} className="text-brand-gold" />
              </div>
              <p className="text-2xl md:text-3xl font-display font-bold mb-1">{stat.value}</p>
              <p className="text-[10px] md:text-xs uppercase tracking-widest text-zinc-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <ServicesSlider />

      {/* About Section */}
      <section className="py-16 md:py-32 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-20 items-center">
          <div className="flex-1 relative w-full">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?auto=format&fit=crop&q=80&w=800" 
                alt="Наша Студия" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-gold/10 blur-3xl -z-10" />
          </div>
          <div className="flex-1">
            <span className="text-brand-gold font-display text-sm uppercase tracking-[0.3em] mb-6 block">Наша Философия</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              МЫ ВЕРИМ, ЧТО КАЖДЫЙ <br />
              КАДР ДОЛЖЕН БЫТЬ <br />
              <span className="italic font-serif font-normal text-zinc-500">Шедевром.</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Основанная в 2024 году, студия Absolute Cinema родилась из страсти к визуальному сторителлингу. Мы объединяем технический опыт с художественным видением, чтобы создавать контент, который не просто выглядит хорошо — он ощущается правильно.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h4 className="font-display font-bold mb-2">Топовое Оборудование</h4>
                <p className="text-sm text-zinc-500">Используем индустриальные стандарты RED и Arri для непревзойденного качества.</p>
              </div>
              <div>
                <h4 className="font-display font-bold mb-2">Экспертная Команда</h4>
                <p className="text-sm text-zinc-500">Коллектив режиссеров, операторов и монтажеров мирового уровня.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Reviews />

      <ContactForm />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-display font-bold tracking-tighter">
            ABSOLUTE <span className="text-brand-gold">CINEMA</span>
          </div>
          <div className="flex gap-8 text-xs uppercase tracking-widest text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Vimeo</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-zinc-600">
            © 2024 Absolute Cinema. Все права защищены.
          </p>
        </div>
      </footer>
    </main>
  );
}
