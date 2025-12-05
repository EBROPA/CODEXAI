import React from 'react';
import { Check, X, Minus } from 'lucide-react';

export const Comparison: React.FC = () => {
  return (
    <section className="py-32 bg-void relative">
       <div className="px-4 md:px-12 max-w-[90rem] mx-auto">
          
          <div className="text-center mb-20">
             <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
                АНАЛИЗ РЫНКА
             </h2>
             <p className="text-zinc-500 font-mono uppercase tracking-widest max-w-xl mx-auto">
                Почему работа с нами — это рациональное бизнес-решение, а не расходы.
             </p>
          </div>

          <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                   <tr className="border-b border-white/20">
                      <th className="py-6 px-4 font-mono text-xs uppercase text-zinc-500 tracking-widest w-1/4">Критерий</th>
                      <th className="py-6 px-4 font-mono text-xs uppercase text-zinc-500 tracking-widest w-1/4">Конструкторы (TILDA/WIX)</th>
                      <th className="py-6 px-4 font-mono text-xs uppercase text-zinc-500 tracking-widest w-1/4">Фриланс</th>
                      <th className="py-6 px-4 font-mono text-lg uppercase text-neon-acid tracking-widest w-1/4 bg-zinc-900/50 border-t-2 border-neon-acid">CODEXAI Agency</th>
                   </tr>
                </thead>
                <tbody className="font-sans text-sm md:text-base text-zinc-300">
                   {/* Row 1 */}
                   <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-6 px-4 font-bold text-white">Уникальность Дизайна</td>
                      <td className="py-6 px-4 text-zinc-500">Шаблонная (0%)</td>
                      <td className="py-6 px-4">Зависит от настроения</td>
                      <td className="py-6 px-4 font-bold text-white bg-zinc-900/50">Абсолютная (100%)</td>
                   </tr>
                   {/* Row 2 */}
                   <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-6 px-4 font-bold text-white">Скорость Загрузки</td>
                      <td className="py-6 px-4 text-zinc-500">Медленно (лишний код)</td>
                      <td className="py-6 px-4">Непредсказуемо</td>
                      <td className="py-6 px-4 font-bold text-white bg-zinc-900/50">&lt; 0.5 сек (Code-based)</td>
                   </tr>
                   {/* Row 3 */}
                   <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-6 px-4 font-bold text-white">Владение Кодом</td>
                      <td className="py-6 px-4 text-red-500">
                        <div className="flex items-center gap-2">
                           <X size={16}/> Аренда
                        </div>
                      </td>
                      <td className="py-6 px-4">
                        <div className="flex items-center gap-2">
                           <Check size={16}/> Да
                        </div>
                      </td>
                      <td className="py-6 px-4 font-bold text-white bg-zinc-900/50">
                        <div className="flex items-center gap-2">
                           <Check size={16} className="text-neon-acid"/> Полная передача IP
                        </div>
                      </td>
                   </tr>
                   {/* Row 4 */}
                   <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-6 px-4 font-bold text-white">Юридическая Гарантия</td>
                      <td className="py-6 px-4 text-zinc-500">
                        <div className="flex items-center gap-2">
                           <Minus size={16}/> Нет
                        </div>
                      </td>
                      <td className="py-6 px-4 text-red-500">
                        <div className="flex items-center gap-2">
                           <X size={16}/> Риск исчезновения
                        </div>
                      </td>
                      <td className="py-6 px-4 font-bold text-white bg-zinc-900/50">
                        <div className="flex items-center gap-2">
                           <Check size={16} className="text-neon-acid"/> Договор + NDA
                        </div>
                      </td>
                   </tr>
                   {/* Row 5 */}
                   <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-6 px-4 font-bold text-white">SEO Потенциал</td>
                      <td className="py-6 px-4 text-zinc-500">Низкий</td>
                      <td className="py-6 px-4">Средний</td>
                      <td className="py-6 px-4 font-bold text-white bg-zinc-900/50">Максимальный (SSR)</td>
                   </tr>
                </tbody>
             </table>
          </div>
       </div>
    </section>
  );
};