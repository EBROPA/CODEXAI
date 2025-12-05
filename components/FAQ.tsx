import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: "Сколько длится проект?",
    a: "Зависит от задачи. Landing Page — 10-14 дней. Корпоративный сайт — 4-6 недель. E-commerce — от 2 месяцев. Мы фиксируем сроки в договоре и платим штрафы за просрочку."
  },
  {
    q: "Как понять, что сайт окупится?",
    a: "Мы не делаем сайт ради сайта. Мы проводим анализ рынка и строим воронку продаж. Перед стартом мы можем просчитать примерную финмодель и окупаемость трафика."
  },
  {
    q: "Работаете ли по договору и предоплате?",
    a: "Да, мы работаем официально (ИП/ООО). Оплата разбивается на этапы: 50% предоплата, 30% после дизайна, 20% перед запуском. Вы всегда видите, за что платите."
  },
  {
    q: "Что по поддержке после запуска?",
    a: "Мы даем 1 месяц бесплатной техподдержки после релиза. Далее вы можете заключить договор на обслуживание или мы обучим вашего сотрудника управлять контентом."
  },
  {
    q: "Помогаете ли вы с текстами?",
    a: "Да, у нас есть копирайтеры. Мы можем написать тексты с нуля на основе интервью или отредактировать ваши материалы, чтобы они продавали."
  },
  {
    q: "Включена ли SEO-оптимизация?",
    a: "Базовая техническая SEO-оптимизация включена во все проекты (Meta-теги, sitemap, правильная структура заголовков, скорость загрузки). Глубокое SEO-продвижение — это отдельная услуга."
  },
  {
    q: "Кому будут принадлежать права на сайт?",
    a: "Вам. После полной оплаты мы передаем все исключительные права на дизайн и код, а также доступы к хостингу и админ-панели."
  },
  {
    q: "На чем вы делаете сайты? Это конструктор?",
    a: "Мы специализируемся на кастомной разработке (Code-based). Используем React, Next.js. Это дает неограниченные возможности дизайна и максимальную скорость. Для простых задач можем использовать Webflow."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-4 md:px-12 bg-black border-t border-white/10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-16 text-center">
          ЧАСТЫЕ <span className="text-zinc-600">ВОПРОСЫ</span>
        </h2>
        
        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div 
              key={idx} 
              className="border border-white/10 bg-zinc-950 overflow-hidden transition-colors hover:border-white/30"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left interactive group"
              >
                <span className="text-lg md:text-xl font-serif text-white pr-8 group-hover:text-neon-acid transition-colors">{item.q}</span>
                <div className={`shrink-0 p-2 rounded-full border border-white/20 transition-all duration-300 ${openIndex === idx ? 'bg-white text-black rotate-180' : 'text-white group-hover:bg-white/10'}`}>
                  {openIndex === idx ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              
              <div 
                className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndex === idx ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 md:p-8 pt-0 text-zinc-400 font-sans text-sm md:text-base leading-relaxed border-t border-white/5">
                  {item.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};