import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, User } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newName, setNewName] = useState('');
  const [newText, setNewText] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch('/api/reviews');
      const data = await response.json();
      setReviews(data.length > 0 ? data : [
        {
          id: 1,
          name: 'Александр К.',
          rating: 5,
          text: 'Потрясающая работа! Снимали рекламный ролик для нашего бренда. Качество картинки и монтаж превзошли все ожидания.',
          date: '15.02.2024'
        },
        {
          id: 2,
          name: 'Мария С.',
          rating: 5,
          text: 'Профессионалы своего дела. Очень внимательны к деталям и пожеланиям. Рекомендую!',
          date: '20.01.2024'
        }
      ]);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setReviews([
        {
          id: 1,
          name: 'Александр К.',
          rating: 5,
          text: 'Потрясающая работа! Снимали рекламный ролик для нашего бренда. Качество картинки и монтаж превзошли все ожидания.',
          date: '15.02.2024'
        },
        {
          id: 2,
          name: 'Мария С.',
          rating: 5,
          text: 'Профессионалы своего дела. Очень внимательны к деталям и пожеланиям. Рекомендую!',
          date: '20.01.2024'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newText) return;

    const review: Review = {
      id: Date.now(),
      name: newName,
      rating: newRating,
      text: newText,
      date: new Date().toLocaleDateString('ru-RU')
    };

    try {
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(review),
      });
      setReviews([review, ...reviews]);
    } catch (error) {
      console.error('Error saving review:', error);
      setReviews([review, ...reviews]);
    }
    
    setNewName('');
    setNewText('');
    setNewRating(5);
    setShowForm(false);
  };

  return (
    <section className="py-12 md:py-24 px-6 bg-zinc-950" id="reviews">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-8">
          <div>
            <span className="text-brand-gold font-display text-sm uppercase tracking-[0.3em] mb-4 block">Отзывы</span>
            <h2 className="text-4xl md:text-7xl font-display font-bold tracking-tighter">
              ЧТО ГОВОРЯТ <br />
              <span className="text-zinc-500 italic font-serif font-normal">Наши Клиенты</span>
            </h2>
          </div>
          
          <button 
            onClick={() => setShowForm(!showForm)}
            className="px-8 py-3 border border-white/20 rounded-full text-sm font-display uppercase tracking-widest hover:bg-white hover:text-black transition-all"
          >
            {showForm ? 'ОТМЕНИТЬ' : 'ОСТАВИТЬ ОТЗЫВ'}
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-16"
            >
              <div className="glass-panel p-8 rounded-3xl max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-zinc-400">Ваше Имя</label>
                      <input 
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors"
                        placeholder="Алексей"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-zinc-400">Оценка</label>
                      <div className="flex gap-2 h-[46px] items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewRating(star)}
                            className="focus:outline-none"
                          >
                            <Star 
                              size={24} 
                              fill={star <= newRating ? '#D4AF37' : 'transparent'} 
                              className={star <= newRating ? 'text-brand-gold' : 'text-zinc-600'}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-zinc-400">Ваш Отзыв</label>
                    <textarea 
                      value={newText}
                      onChange={(e) => setNewText(e.target.value)}
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-gold transition-colors resize-none"
                      placeholder="Поделитесь впечатлениями..."
                    />
                  </div>
                  <button className="w-full bg-brand-gold text-white font-display font-bold py-4 rounded-xl hover:bg-white hover:text-black transition-all">
                    ОПУБЛИКОВАТЬ
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={review.id}
              className="glass-panel p-8 rounded-3xl flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={14} 
                      fill={i < review.rating ? '#D4AF37' : 'transparent'} 
                      className={i < review.rating ? 'text-brand-gold' : 'text-zinc-600'}
                    />
                  ))}
                </div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500">{review.date}</span>
              </div>
              
              <p className="text-zinc-300 mb-8 flex-grow italic">"{review.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center">
                  <User size={18} className="text-brand-gold" />
                </div>
                <span className="font-display font-bold">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
