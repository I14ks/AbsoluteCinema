import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X } from 'lucide-react';

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsVideoOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Prevent scroll when video is open
  useEffect(() => {
    if (isVideoOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isVideoOpen]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col items-center">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-cinematic-shot-of-a-man-filming-with-a-camera-34444-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>

      <div className="relative z-10 flex-grow flex items-center justify-center px-6 py-20 max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="inline-block text-brand-gold font-display text-sm uppercase tracking-[0.5em] mb-6">
            EST. 2024 — МЕДИА ПРОДАКШН
          </span>
          <h1 className="text-5xl md:text-9xl font-display font-bold tracking-tighter leading-[0.85] mb-8">
            ABSOLUTE <br />
            <span className="text-white/20 text-glow">CINEMA</span>
          </h1>
          <p className="text-zinc-300 text-lg md:text-2xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
            Мы не просто записываем моменты. Мы создаем кинематографический опыт через профессиональную съемку и высококлассную постобработку.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={scrollToContact}
              className="px-10 py-4 bg-white text-black font-display font-bold rounded-full hover:bg-brand-gold hover:text-white transition-all transform hover:scale-105"
            >
              НАЧАТЬ ПРОЕКТ
            </button>
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="px-10 py-4 border border-white text-white font-display font-bold rounded-full hover:bg-white hover:text-black transition-all transform hover:scale-105"
            >
              WATCH SHOWREEL
            </button>
          </div>
        </motion.div>
      </div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
          >
            <button 
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]"
            >
              <X size={40} />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            >
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                title="Showreel"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="relative z-10 pb-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-zinc-500">Листайте</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
