import React from 'react';
import { ArrowRight, Layout, Bot, Brain, Shield, Rocket, Cpu, Database, ChevronRight, Terminal, Layers, Code2 } from 'lucide-react';
import { useRouter, useParams } from '../lib/router';
import { ServiceID } from '../types';

type ServiceData = {
    id: ServiceID;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    icon: React.ReactNode;
    features: {
        title: string;
        desc?: string;
        points: string[];
    }[];
    workflow: {
        step: string;
        title: string;
        desc: string;
    }[];
    techStack: string[];
};

const SERVICES_DATA: ServiceData[] = [
    {
        id: 'SERVICE_WEB',
        slug: 'web',
        title: "Веб-Разработка",
        subtitle: "Classic + High Performance",
        description: "Классическая разработка сайтов, доведенная до совершенства. Мы создаем быстрые, SEO-оптимизированные решения на современном стеке технологий, которые конвертируют трафик в деньги.",
        icon: <Layout className="text-neon-acid" size={48} />,
        features: [
            {
                title: "LANDING PAGE",
                desc: "Для быстрого запуска",
                points: ["Анализ конкурентов и офферов", "Уникальный UI дизайн", "Адаптив Mobile/Tablet", "Высокая конверсия"]
            },
            {
                title: "CORPORATE",
                desc: "Имидж и HR-бренд",
                points: ["Tone of Voice бренда", "5-10 уникальных страниц", "CMS (Админ-панель)", "Многоязычность"]
            },
            {
                title: "E-COMMERCE",
                desc: "Онлайн-торговля",
                points: ["Каталог и фильтры", "Корзина и Эквайринг", "Личный кабинет", "Синхронизация с 1С/МойСклад"]
            }
        ],
        workflow: [
            { step: "01", title: "Discovery", desc: "Анализ ниши, конкурентов и целевой аудитории." },
            { step: "02", title: "UI/UX Design", desc: "Прототипирование и отрисовка дизайн-макетов." },
            { step: "03", title: "Frontend", desc: "Верстка на React/Next.js с анимациями." },
            { step: "04", title: "Launch", desc: "Интеграция CMS, SEO-настройка и деплой." }
        ],
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Sanity CMS", "Vercel"]
    },
    {
        id: 'SERVICE_BOTS',
        slug: 'bots',
        title: "Telegram Боты",
        subtitle: "Automation & Sales Funnels",
        description: "Не просто «кнопочное меню», а полноценные цифровые сотрудники. Автоматизация продаж, поддержки и внутренних процессов компании через Telegram.",
        icon: <Bot className="text-neon-acid" size={48} />,
        features: [
            {
                title: "Боты-воронки",
                desc: "Sales Funnels",
                points: ["Прогрев клиента контентом", "Квалификация лида", "Выдача лид-магнитов", "Доведение до оплаты"]
            },
            {
                title: "HR-боты",
                desc: "Онбординг сотрудников",
                points: ["Выдача доступов", "Обучение регламентам", "Прием сканов документов", "Ответы на частые вопросы"]
            },
            {
                title: "Сервисные боты",
                desc: "Запись и бронирование",
                points: ["Интеграция с Google Calendar/YClients", "Выбор слота для записи", "Напоминания за час до визита", "Идеально для услуг"]
            }
        ],
        workflow: [
            { step: "01", title: "Logic Map", desc: "Разработка сценариев и логики бота в Miro." },
            { step: "02", title: "Architecture", desc: "Выбор базы данных и структуры API." },
            { step: "03", title: "Coding", desc: "Написание кода бота на Python/Node.js." },
            { step: "04", title: "Integration", desc: "Подключение платежек и CRM." }
        ],
        techStack: ["Python", "Aiogram", "Node.js", "PostgreSQL", "Redis", "Docker", "Stripe API"]
    },
    {
        id: 'SERVICE_AI',
        slug: 'ai',
        title: "AI и Нейросети",
        subtitle: "High-Ticket Tech",
        description: "Внедрение искусственного интеллекта в бизнес-процессы. От умных ассистентов поддержки до автоматической генерации контента и аналитики.",
        icon: <Brain className="text-neon-acid" size={48} />,
        features: [
            {
                title: "Умные ассистенты (RAG)",
                desc: "Поддержка 24/7",
                points: ["Обучение на базе знаний компании", "Ответы без скриптов", "Интеграция с CRM", "Обработка PDF инструкций"]
            },
            {
                title: "Генерация Контента",
                desc: "Автоматизация SMM",
                points: ["AI-копирайтинг постов", "Генерация изображений (Stable Diffusion)", "Автопостинг в соцсети", "Рерайт новостей"]
            },
            {
                title: "Аналитика",
                desc: "Data Science",
                points: ["Анализ звонков и переписок", "Прогнозирование спроса", "Сегментация клиентов", "Scoring лидов"]
            }
        ],
        workflow: [
            { step: "01", title: "Audit", desc: "Анализ процессов, которые можно отдать AI." },
            { step: "02", title: "Training", desc: "Сбор датасета и дообучение модели." },
            { step: "03", title: "Development", desc: "Разработка API и интерфейса." },
            { step: "04", title: "Testing", desc: "Проверка на галлюцинации и точность." }
        ],
        techStack: ["OpenAI API", "LangChain", "Pinecone", "Python", "TensorFlow", "Hugging Face"]
    },
    {
        id: 'SERVICE_COMPLEX',
        slug: 'complex',
        title: "Сложные Интеграции",
        subtitle: "Custom Architecture & PWA",
        description: "Разработка сложных веб-сервисов, личных кабинетов и высоконагруженных систем. Когда коробочные решения уже не справляются.",
        icon: <Database className="text-neon-acid" size={48} />,
        features: [
            {
                title: "LMS Платформы",
                desc: "Образовательные системы",
                points: ["Кабинеты учеников", "Прием домашних заданий", "Геймификация", "Видео-стриминг"]
            },
            {
                title: "PWA Приложения",
                desc: "Web как App",
                points: ["Установка на экран телефона", "Работа офлайн", "Push-уведомления", "Экономия бюджета на Store"]
            },
            {
                title: "SaaS Решения",
                desc: "Облачные сервисы",
                points: ["Мультитенантность", "Биллинг подписки", "API для клиентов", "Админ-панели"]
            }
        ],
        workflow: [
            { step: "01", title: "Architecture", desc: "Проектирование БД и связей." },
            { step: "02", title: "Backend", desc: "Разработка API и микросервисов." },
            { step: "03", title: "Frontend", desc: "Разработка клиентской части." },
            { step: "04", title: "QA", desc: "Нагрузочное тестирование и безопасность." }
        ],
        techStack: ["Node.js", "NestJS", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS/Yandex Cloud"]
    },
    {
        id: 'SERVICE_TMA',
        slug: 'tma',
        title: "Telegram Mini Apps",
        subtitle: "Future of Mobile",
        description: "Полноценные веб-приложения, работающие внутри Telegram. Идеально для e-commerce, сервисов доставки, бронирования и Web3 проектов.",
        icon: <Rocket className="text-neon-acid" size={48} />,
        features: [
            {
                title: "E-com Mini App",
                desc: "Магазин в мессенджере",
                points: ["Бесшовный вход (без логина)", "Оплата через Apple/Google Pay", "Доступ к нативному интерфейсу", "Виральное распространение"]
            },
            {
                title: "GameFi & Utilities",
                desc: "Игры и сервисы",
                points: ["Clicker механики", "Web3 кошельки", "Дашборды", "Интерактив"]
            }
        ],
        workflow: [
            { step: "01", title: "Concept", desc: "Проработка механики Mini App." },
            { step: "02", title: "UI/UX", desc: "Дизайн под мобильные устройства." },
            { step: "03", title: "TWA Dev", desc: "Разработка Frontend + Bot API." },
            { step: "04", title: "Deploy", desc: "Настройка SSL и веб-хуков." }
        ],
        techStack: ["React", "Telegram WebApp API", "TonConnect", "Node.js", "Vite"]
    },
    {
        id: 'SERVICE_REPUTATION',
        slug: 'reputation',
        title: "Reputation Guard",
        subtitle: "AI Protection",
        description: "Управление репутацией бренда в сети (SERM). Мониторинг упоминаний, работа с отзывами и вытеснение негатива с помощью технологий.",
        icon: <Shield className="text-neon-acid" size={48} />,
        features: [
            {
                title: "SERM",
                desc: "Чистка выдачи",
                points: ["Вытеснение негатива", "Заполнение ТОП-10 позитивом", "Работа с гео-сервисами", "Удаление клеветы"]
            },
            {
                title: "Мониторинг",
                desc: "24/7 Tracking",
                points: ["Отслеживание упоминаний бренда", "Мгновенная реакция", "Аналитика тональности", "Отчетность"]
            }
        ],
        workflow: [
            { step: "01", title: "Audit", desc: "Анализ текущей репутации." },
            { step: "02", title: "Strategy", desc: "План по вытеснению и посеву." },
            { step: "03", title: "Execution", desc: "Публикация контента и работа с площадками." },
            { step: "04", title: "Support", desc: "Ежемесячный контроль." }
        ],
        techStack: ["Brand Analytics", "AI Text Gen", "SEO Tools", "Parser"]
    },
    {
        id: 'SERVICE_CUSTOM',
        slug: 'custom',
        title: "Уникальный Продукт",
        subtitle: "Tailor-made Software",
        description: "Решение нестандартных задач, которые не вписываются в рамки обычных услуг. От интерактивных инсталляций до специфического ПО.",
        icon: <Cpu className="text-neon-acid" size={48} />,
        features: [
            {
                title: "MVP Стартапа",
                desc: "Быстрый запуск",
                points: ["Проверка гипотезы", "Минимальный бюджет", "Фокус на главной функции", "Быстрый Time-to-market"]
            },
            {
                title: "Creative Coding",
                desc: "Wow-эффекты",
                points: ["WebGL сайты", "Интерактивные стенды", "Генеративная графика", "AR/VR"]
            }
        ],
        workflow: [
            { step: "01", title: "Brief", desc: "Глубокое погружение в идею." },
            { step: "02", title: "R&D", desc: "Исследование технических возможностей." },
            { step: "03", title: "Prototype", desc: "Создание рабочего прототипа." },
            { step: "04", title: "Scale", desc: "Масштабирование продукта." }
        ],
        techStack: ["Custom Stack", "WebGL", "Three.js", "Arduino", "Socket.io"]
    }
];

export const ServicesPage: React.FC = () => {
  const router = useRouter();
  const params = useParams(); 
  const { slug } = params as { slug?: string }; 

  // Use the slug to find the service, or default to the first one.
  // This ensures even if the slug is invalid or empty (like /services), we show something relevant.
  const activeService = SERVICES_DATA.find(s => s.slug === slug) || SERVICES_DATA[0];

  return (
    <div className="min-h-screen bg-black pt-24 pb-20 px-4 md:px-12 flex flex-col lg:flex-row gap-12 relative overflow-hidden">
        
        {/* Decorative Background */}
        <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-neon-acid/5 blur-[150px] rounded-full pointer-events-none -z-10" />
        <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-neon-purple/5 blur-[150px] rounded-full pointer-events-none -z-10" />

        {/* Sidebar Nav */}
        <aside className="w-full lg:w-1/4 lg:sticky lg:top-32 self-start z-20">
             <div className="mb-8 font-mono text-neon-acid text-xs uppercase tracking-widest flex items-center gap-2">
                <Layers size={14} /> Направления
             </div>
             
             {/* Desktop Sidebar / Mobile Horizontal Scroll */}
             <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-4 lg:pb-0 hide-scrollbar">
                {SERVICES_DATA.map(item => (
                    <button
                        key={item.id}
                        onClick={() => router.push(`/services/${item.slug}`)}
                        className={`
                            whitespace-nowrap px-4 py-3 text-left font-serif text-sm md:text-base border border-white/10 transition-all duration-300
                            ${activeService.id === item.id 
                                ? 'bg-white text-black border-white' 
                                : 'bg-black text-zinc-500 hover:text-white hover:border-white/30'}
                        `}
                    >
                        {item.title}
                    </button>
                ))}
             </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0 z-10 animate-float-in">
             {/* Header */}
             <div className="mb-16 border-b border-white/10 pb-12">
                 <div className="flex items-center gap-4 mb-6">
                     <div className="p-3 bg-zinc-900 border border-white/10 rounded-full text-neon-acid">
                         {activeService.icon}
                     </div>
                     <span className="font-mono text-xs text-neon-acid uppercase tracking-widest px-3 py-1 bg-neon-acid/10 rounded-full border border-neon-acid/20">
                         {activeService.subtitle}
                     </span>
                 </div>
                 
                 <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-[0.9] tracking-tighter">
                     {activeService.title}
                 </h1>
                 
                 <p className="text-zinc-400 font-sans text-lg md:text-xl leading-relaxed max-w-2xl">
                     {activeService.description}
                 </p>
             </div>

             {/* Features Grid */}
             <div className="grid md:grid-cols-2 gap-8 mb-20">
                 {activeService.features.map((feature, idx) => (
                     <div key={idx} className="bg-zinc-950/50 border border-white/10 p-8 hover:border-neon-acid/30 transition-colors group">
                         <div className="font-mono text-neon-acid text-xs uppercase tracking-widest mb-2">0{idx + 1}</div>
                         <h3 className="text-2xl font-serif font-bold text-white mb-1 group-hover:text-neon-acid transition-colors">{feature.title}</h3>
                         <p className="text-zinc-500 text-xs uppercase tracking-wide mb-6">{feature.desc}</p>
                         <ul className="space-y-3">
                             {feature.points.map((point, pIdx) => (
                                 <li key={pIdx} className="flex items-start gap-3 text-sm text-zinc-300">
                                     <ChevronRight size={16} className="text-neon-acid mt-0.5 shrink-0" />
                                     <span>{point}</span>
                                 </li>
                             ))}
                         </ul>
                     </div>
                 ))}
             </div>

             {/* Workflow Section */}
             <div className="mb-20">
                 <h2 className="text-3xl font-serif font-bold text-white mb-8 flex items-center gap-3">
                    <Terminal size={24} className="text-zinc-500" />
                    Процесс
                 </h2>
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                     {activeService.workflow.map((flow, idx) => (
                         <div key={idx} className="bg-zinc-900 p-6 border-l-2 border-neon-acid/20 hover:border-neon-acid transition-colors">
                             <div className="font-mono text-xl text-zinc-600 mb-2">{flow.step}</div>
                             <h4 className="font-bold text-white mb-2">{flow.title}</h4>
                             <p className="text-xs text-zinc-400 leading-relaxed">{flow.desc}</p>
                         </div>
                     ))}
                 </div>
             </div>

             {/* Tech Stack */}
             <div className="mb-20 bg-zinc-950 border border-white/10 p-8">
                 <h2 className="text-xl font-mono text-zinc-500 uppercase tracking-widest mb-6 flex items-center gap-3">
                    <Code2 size={18} /> Технологический Стек
                 </h2>
                 <div className="flex flex-wrap gap-3">
                     {activeService.techStack.map((tech, idx) => (
                         <span key={idx} className="px-4 py-2 bg-black border border-white/10 text-zinc-300 font-mono text-xs uppercase hover:text-neon-acid hover:border-neon-acid transition-colors cursor-default">
                             {tech}
                         </span>
                     ))}
                 </div>
             </div>

             {/* CTA */}
             <div className="flex justify-end">
                <button 
                    onClick={() => router.push('/contact')}
                    className="group relative px-10 py-6 bg-neon-acid text-black font-bold font-mono text-sm uppercase tracking-widest hover:bg-white transition-colors overflow-hidden"
                >
                    <span className="relative z-10 flex items-center gap-3">
                        Заказать {activeService.title} <ArrowRight size={18} />
                    </span>
                </button>
             </div>
        </div>
    </div>
  );
};