import React, { useEffect, useRef } from 'react';

export const Philosophy: React.FC = () => {
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll('.reveal-text');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-40 px-4 md:px-12 max-w-[90rem] mx-auto relative overflow-hidden">
      {/* Large background decorative text */}
      <div className="absolute right-0 top-20 text-[20vw] font-serif text-white/5 font-bold leading-none pointer-events-none select-none z-0 mix-blend-difference">
        FOCUS
      </div>

      <div className="grid md:grid-cols-12 gap-12 items-center relative z-10">
        <div className="md:col-span-8">
            <h2 className="reveal-text font-mono text-neon-acid text-sm uppercase tracking-widest mb-8">
              // Наш Подход
            </h2>
            <div ref={textRef} className="space-y-8">
              <p className="text-3xl md:text-5xl font-sans font-light leading-[1.2] text-white reveal-text transition-delay-100">
                Красота без функции — это искусство. <br/>
                Функция без красоты — это скука.
              </p>
              <p className="text-2xl md:text-4xl font-serif italic text-zinc-400 reveal-text transition-delay-200">
                Мы находим баланс.
              </p>
              <div className="w-24 h-[1px] bg-neon-acid reveal-text transition-delay-300"></div>
              <p className="text-zinc-500 text-lg md:text-xl max-w-2xl font-sans reveal-text transition-delay-400 leading-relaxed">
                В мире, переполненном шаблонами, побеждает тот, кто уникален. Мы создаем сайты, которые вызывают доверие с первой секунды и желание купить — со второй.
              </p>
            </div>
        </div>
        
        <div className="md:col-span-4 flex flex-col justify-end items-end gap-12 border-l border-white/10 pl-8 md:pl-0 md:border-l-0">
           <div className="reveal-text transition-delay-500 text-right w-full">
              <span className="block text-5xl md:text-7xl font-serif text-white mb-2">100%</span>
              <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest border-t border-zinc-800 pt-2 inline-block w-full text-right">Уникальный дизайн</span>
           </div>
           <div className="reveal-text transition-delay-600 text-right w-full">
              <span className="block text-5xl md:text-7xl font-serif text-white mb-2">24/7</span>
              <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest border-t border-zinc-800 pt-2 inline-block w-full text-right">Поддержка</span>
           </div>
        </div>
      </div>
    </section>
  );
};