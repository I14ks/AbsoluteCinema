import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Mail, SendHorizontal, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

const projectTypes = [
  'Рекламное видео',
  'Fashion съемка',
  'Музыкальный клип',
  'Пост-продакшн',
  'Корпоративное видео',
  'Документальный фильм',
  'Имиджевый ролик',
  'Другое',
];

export default function ContactForm() {
  const [contactMethod, setContactMethod] = useState<'email' | 'telegram'>('email');
  const [selectedProject, setSelectedProject] = useState('Тип проекта');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', contact: '', message: '' });
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.contact || !formData.message) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          contact: formData.contact,
          contactMethod,
          projectType: selectedProject !== 'Тип проекта' ? selectedProject : null,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({ name: '', contact: '', message: '' });
        setSelectedProject('Тип проекта');
        setTimeout(() => setSubmitSuccess(false), 3000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-24 px-6 bg-black" id="contact">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-7xl font-display font-bold mb-8 leading-none">
            ДАВАЙТЕ СОЗДАДИМ <br />
            <span className="text-brand-gold">ЧТО-ТО</span> <br />
            ЛЕГЕНДАРНОЕ.
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
            Есть проект на примете? Мы будем рады его обсудить. Наша команда готова воплотить ваше видение в жизнь с кинематографической точностью.
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Напишите нам</p>
              <p className="text-xl md:text-2xl font-display">hello@absolutecinema.pro</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Наш адрес</p>
              <p className="text-xl md:text-2xl font-display">Студия 42, Креативный квартал<br />Лондон, Великобритания</p>
            </div>
          </div>
        </div>

        <div className="glass-panel p-6 md:p-12 rounded-3xl">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <label className="text-xs uppercase tracking-widest text-zinc-400 block text-center">Выберите удобный способ связи</label>
              <div className="flex justify-center p-1 bg-white/5 rounded-2xl max-w-xs mx-auto border border-white/10">
                <button
                  type="button"
                  onClick={() => setContactMethod('email')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-display text-sm uppercase tracking-widest ${
                    contactMethod === 'email' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Mail size={16} />
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => setContactMethod('telegram')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-display text-sm uppercase tracking-widest ${
                    contactMethod === 'telegram' ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <SendHorizontal size={16} />
                  Telegram
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-zinc-400">Имя</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder="Иван Иванов"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-zinc-400">
                  {contactMethod === 'email' ? 'Ваш Email' : 'Ваш Telegram'}
                </label>
                <input 
                  type="text" 
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors"
                  placeholder={contactMethod === 'email' ? 'ivan@example.com' : '@username'}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-zinc-400">Тип проекта</label>
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={cn(
                    "w-full flex items-center justify-between bg-white/5 border rounded-xl px-4 py-3 focus:outline-none transition-colors",
                    selectedProject === 'Тип проекта' ? "border-white/10" : "border-brand-gold"
                  )}
                >
                  <span className={cn(
                    "font-display",
                    selectedProject === 'Тип проекта' ? "text-zinc-500" : "text-white"
                  )}>
                    {selectedProject}
                  </span>
                  <motion.div
                    animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown size={18} className="text-brand-gold" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute z-20 w-full mt-2 bg-zinc-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50"
                    >
                      <div className="py-2 max-h-48 overflow-y-auto scrollbar-hide">
                        {projectTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => {
                              setSelectedProject(type);
                              setIsDropdownOpen(false);
                            }}
                            className={cn(
                              "w-full px-4 py-3 text-left font-display transition-colors flex items-center justify-between scrollbar-hide",
                              selectedProject === type
                                ? "text-brand-gold bg-brand-gold/10"
                                : "text-zinc-400 hover:text-white hover:bg-white/5"
                            )}
                          >
                            {type}
                            {selectedProject === type && (
                              <motion.div
                                layoutId="activeProjectIndicator"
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
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-zinc-400">Сообщение</label>
              <textarea 
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors resize-none"
                placeholder="Расскажите о вашем проекте..."
              />
            </div>

            {submitSuccess && (
              <div className="p-4 bg-green-500/20 border border-green-500 rounded-xl text-green-400 text-center">
                Сообщение успешно отправлено!
              </div>
            )}

            <button 
              disabled={isSubmitting}
              className="w-full bg-white text-black font-display font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-gold hover:text-white transition-all group disabled:opacity-50"
            >
              {isSubmitting ? 'ОТПРАВКА...' : 'ОТПРАВИТЬ СООБЩЕНИЕ'}
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
