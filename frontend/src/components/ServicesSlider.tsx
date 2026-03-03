import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const categories = [
  'Все Проекты',
  'Мода и Эдиториал',
  'Рекламное Видео',
  'Музыкальные Клипы',
  'Событийная Съемка',
  'Пост-продакшн',
];

const services = [
  {
    title: 'Мода и Эдиториал',
    description: 'Высококлассная фотография для журналов и брендов.',
    image: 'https://images.unsplash.com/photo-1539109132314-34a936ee5586?auto=format&fit=crop&q=80&w=1200',
  },
  {
    title: 'Рекламное Видео',
    description: 'Динамичное видеопроизводство для продуктов и услуг.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200',
  },
  {
    title: 'Музыкальные Клипы',
    description: 'Креативный визуальный сторителлинг для артистов.',
    image: 'https://images.unsplash.com/photo-1514525253361-bee8718a74a2?auto=format&fit=crop&q=80&w=1200',
  },
  {
    title: 'Событийная Съемка',
    description: 'Запечатление сути ваших самых важных моментов.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
  },
  {
    title: 'Пост-продакшн',
    description: 'Экспертная цветокоррекция и кинематографический монтаж.',
    image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=1200',
  },
];

export default function ServicesSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('Все Проекты');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredServices = selectedCategory === 'Все Проекты'
    ? services
    : services.filter(s => s.title === selectedCategory);

  const next = () => setCurrentIndex((prev) => (prev + 1) % filteredServices.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + filteredServices.length) % filteredServices.length);

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [filteredServices.length]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDragEnd = (event: any, info: any) => {
    const threshold = 50;
    if (info.offset.x < -threshold) {
      next();
    } else if (info.offset.x > threshold) {
      prev();
    }
  };

  return (
    <section className="py-12 md:py-24 px-6 bg-zinc-950 relative overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-brand-gold font-display text-sm uppercase tracking-[0.3em] mb-4 block">Наш Опыт</span>
            <h2 className="text-4xl md:text-7xl font-display font-bold tracking-tighter">
              СОЗДАЕМ <br />
              <span className="text-zinc-500 italic font-serif font-normal">Визуальное Совершенство</span>
            </h2>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors group"
            >
              <span className="text-sm font-display uppercase tracking-widest">{selectedCategory}</span>
              <motion.div
                animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} className="text-brand-gold" />
              </motion.div>
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-64 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 z-20"
                >
                  <div className="py-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => {
                          setSelectedCategory(category);
                          setIsDropdownOpen(false);
                        }}
                        className={cn(
                          "w-full px-5 py-3 text-left text-sm font-display uppercase tracking-widest transition-colors flex items-center justify-between",
                          selectedCategory === category
                            ? "text-brand-gold bg-brand-gold/10"
                            : "text-zinc-400 hover:text-white hover:bg-white/5"
                        )}
                      >
                        {category}
                        {selectedCategory === category && (
                          <motion.div
                            layoutId="activeIndicator"
                            className="w-1.5 h-1.5 rounded-full bg-brand-gold"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-2xl touch-pan-y">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={`${selectedCategory}-${currentIndex}`}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              <img 
                src={filteredServices[currentIndex].image} 
                alt={filteredServices[currentIndex].title}
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-0 left-0 p-8 md:p-16 pointer-events-none">
                <motion.h3 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl md:text-5xl font-display font-bold mb-4"
                >
                  {filteredServices[currentIndex].title}
                </motion.h3>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-zinc-300 max-w-md text-base md:text-lg"
                >
                  {filteredServices[currentIndex].description}
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-2 mt-8 justify-center">
          {filteredServices.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={cn(
                "h-1 transition-all duration-300 rounded-full",
                currentIndex === idx ? "w-12 bg-brand-gold" : "w-4 bg-white/20"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
