/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Brain, 
  MessageSquare, 
  Database, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  XCircle, 
  ChevronRight,
  Globe,
  Zap,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utils ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

gsap.registerPlugin(ScrollTrigger);

// --- Translations ---
const translations = {
  ru: {
    nav: {
      launch: "Запуск через:",
      reserve: "Лист ожидания",
    },
    hero: {
      tagline: "Твой отдел продаж работает на 20%. Время включить 100%.",
      headline: "Встречай SalesClaw.",
      subheadline: "Это не чат-бот. Это твой лучший автономный ИИ-агент.",
      points: [
        { text: "САМ автоматически проанализирует ваш бизнес и обучится", icon: "Brain" },
        { text: "Обработает вашу базу архивных лидов", icon: "Database" },
        { text: "Будет общаться, продавать и гасить возражения при помощи НЛП", icon: "MessageSquare" },
        { text: "Изучит всю вашу историю переписки, чтобы быть как ниндзя", icon: "Zap" }
      ],
      ctaPrimary: "Нанять SalesClaw",
      ctaSecondary: "Как это работает (60с)",
    },
    shift: {
      title: "Зачем платить людям за ошибки?",
      human: {
        label: "Человек-менеджер",
        points: [
          "Дорого: Зарплата, налоги, рабочее место.",
          "Медленно: Ответ лиду через 15 минут = потеря клиента.",
          "Лениво: Ненавидит CRM, забывает двигать сделки.",
          "Уязвимо: Просит прибавку, уходит к конкурентам, выгорает.",
          "Эмоционально: Сливается на сложных возражениях."
        ]
      },
      claw: {
        label: "SalesClaw AI-Agent",
        points: [
          "Окупаемо: В 10 раз дешевле сотрудника.",
          "Мгновенно: Ответ в ТГ/WA за 3 секунды 24/7/365.",
          "Дисциплинировано: Автономно обеспечивает 100% гигиену CRM.",
          "Надежно: Всегда на связи, не болеет, работает на пике.",
          "Профессионально: Нейросетевая отработка любых возражений."
        ]
      }
    },
    skills: {
      title: "Автономия полного цикла. Промпт-инжиниринг в прошлом.",
      card1: {
        title: "Анализ \"Свалки Данных\" и Автообучение",
        desc: "Просто дай агенту свалку файлов: инструкции, регламенты, каталоги, историю переписки. Оркестратор SalesClaw за считанные минуты проанализирует этот хаос, выделит структуру бизнеса, поймет сильные стороны и контрвозражения. Он обучается твоему стилю сам. Ты даешь доступ — он выдает готовую систему."
      },
      card2: {
        title: "Omnichannel Outbound & Inbound",
        desc: "Уникальные инструменты для работы с каждым мессенджером. Отвечает на входящие на всех платформах мгновенно, не путая контекст. Реанимирует архивные базы: сам вступает в диалог, выявляет интерес и продает. Ведет диалог в Telegram или WhatsApp так, что клиент не отличит его от человека."
      },
      card3: {
        title: "CRM Автономия без костылей",
        desc: "Это не просто интеграция, это автономия уровня \"Сотрудник года\". SalesClaw логинится в AMO или Bitrix, сам создает сделки, двигает их по воронке, обновляет поля, создает задачи для людей (если нужно) и обеспечивает идеальную гигиену данных. Никакого ручного ведения."
      }
    },
    analytics: {
      title: "Интеллект, который находит потерянную выручку.",
      desc: "SalesClaw анализирует 100% взаимодействий и подсвечивает то, что люди упускают.",
      items: [
        { title: "Обнаружение утечек выручки", desc: "Агент подсветит, на каком этапе воронки и в какое время суток вы теряете больше всего денег." },
        { title: "Анализ конкурентных преимуществ", desc: "На основе закрытых сделок покажет, какое именно преимущество сейчас работает лучше всего." },
        { title: "Мониторинг эффективности сотрудников", desc: "Проанализирует работу твоих живых сотрудников (если они еще остались) и даст рекомендации." }
      ],
      liveIntel: "Живой интеллект",
      accuracy: "Точность ИИ"
    },
    process: {
      title: "Как SalesClaw становится твоим лучшим сотрудником",
      steps: [
        { title: "Анализ", desc: "Загрузи историю переписки и документы. Агент изучит всё за 2 часа." },
        { title: "Обучение", desc: "SalesClaw адаптируется под твой TOV и специфику продукта." },
        { title: "Запуск", desc: "Подключи CRM и мессенджеры. Агент начинает работать мгновенно." },
        { title: "Результат", desc: "Получай готовые сделки и идеальную отчетность в CRM." }
      ]
    },
    anticipation: {
      title: "Будущее продаж наступает через:",
      trusted: "Нам доверяют визионеры из:",
      units: {
        days: "дней",
        hours: "часов",
        minutes: "минут",
        seconds: "секунд"
      }
    },
    footer: {
      title: "Хватит сливать бюджет на человеческий фактор. Количество мест на Beta-тестирование SalesClaw ограничено. Займи свое место.",
      cta: "Вступить в Waitlist SalesClaw Beta",
      privacy: "Конфиденциальность",
      terms: "Условия"
    }
  },
  en: {
    nav: {
      launch: "Launching in:",
      reserve: "Waitlist",
    },
    hero: {
      tagline: "Your sales team works at 20%. Time to turn on 100%.",
      headline: "Meet SalesClaw.",
      subheadline: "This is not a chatbot. This is your best autonomous AI agent.",
      points: [
        { text: "AUTOMATICALLY analyzes your business and learns", icon: "Brain" },
        { text: "Processes your archive lead database", icon: "Database" },
        { text: "Communicates, sells, and handles objections using NLP", icon: "MessageSquare" },
        { text: "Studies your entire chat history to be like a ninja", icon: "Zap" }
      ],
      ctaPrimary: "Hire SalesClaw",
      ctaSecondary: "How it works (60s)",
    },
    shift: {
      title: "Why pay humans for mistakes?",
      human: {
        label: "Human Salesperson",
        points: [
          "Expensive: Salary, taxes, workspace.",
          "Slow: Response to a lead in 15 minutes = loss of a client.",
          "Lazy: Hates AMO/Bitrix, forgets to move deals.",
          "Vulnerable: Asks for a raise, leaves for competitors, burns out.",
          "Emotional: Fails on complex objections."
        ]
      },
      claw: {
        label: "SalesClaw AI-Agent",
        points: [
          "Profitable: 10 times cheaper than an employee.",
          "Instant: Response in TG/WA in 3 seconds 24/7/365.",
          "Disciplined: Autonomously ensures 100% CRM hygiene.",
          "Reliable: Always online, doesn't get sick, works at peak.",
          "Professional: Neural network handling of any objections."
        ]
      }
    },
    skills: {
      title: "Full Cycle Autonomy. Prompt engineering is in the past.",
      card1: {
        title: "\"Data Dump\" Analysis & Auto-learning",
        desc: "Just give the agent a dump of files: instructions, regulations, catalogs, correspondence history. SalesClaw's Orchestrator will analyze this chaos in minutes, highlight the business structure, understand strengths and counter-objections. It learns your style itself. You give access — it gives a ready system."
      },
      card2: {
        title: "Omnichannel Outbound & Inbound",
        desc: "Unique tools for working with each messenger. Responds to incoming on all platforms instantly, without confusing the context. Revives archive databases: enters into dialogue itself, identifies interest and sells. Conducts a dialogue in Telegram or WhatsApp so that the client will not distinguish it from a person."
      },
      card3: {
        title: "CRM Autonomy without crutches",
        desc: "This is not just integration, it's autonomy of the \"Employee of the Year\" level. SalesClaw logs into AMO or Bitrix, creates deals itself, moves them along the funnel, updates fields, creates tasks for people (if necessary) and ensures perfect data hygiene. No manual management."
      }
    },
    analytics: {
      title: "Intelligence that finds lost revenue.",
      desc: "SalesClaw analyzes 100% of interactions and highlights what people miss.",
      items: [
        { title: "Revenue Leak Detection", desc: "The agent will highlight at what stage of the funnel and at what time of day you lose the most money." },
        { title: "Competitive Advantage Analysis", desc: "Based on closed deals, it will show which advantage is working best right now." },
        { title: "Employee Efficiency Monitoring", desc: "Analyzes the work of your live employees (if they are still left) and gives recommendations." }
      ]
    },
    process: {
      title: "How SalesClaw becomes your best employee",
      steps: [
        { title: "Analysis", desc: "Upload correspondence history and documents. The agent will study everything in 2 hours." },
        { title: "Learning", desc: "SalesClaw adapts to your TOV and product specifics." },
        { title: "Launch", desc: "Connect CRM and messengers. The agent starts working instantly." },
        { title: "Result", desc: "Get ready deals and perfect reporting in CRM." }
      ]
    },
    anticipation: {
      title: "The future of sales arrives in:",
      trusted: "Trusted by visionaries at:",
    },
    footer: {
      title: "Stop draining your budget on human error. The number of places for SalesClaw Beta testing is limited. Secure your spot.",
      cta: "Join Waitlist SalesClaw Beta",
    }
  }
};

// --- Components ---

const MagneticButton = ({ children, className, variant = 'primary' }: { children: React.ReactNode, className?: string, variant?: 'primary' | 'secondary' }) => {
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(btn, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out"
      });
    };

    const handleMouseLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
    };

    btn.addEventListener('mousemove', handleMouseMove);
    btn.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      btn.removeEventListener('mousemove', handleMouseMove);
      btn.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <button 
      ref={btnRef}
      className={cn(
        "group relative overflow-hidden rounded-full font-display font-bold transition-all duration-300",
        variant === 'primary' 
          ? "bg-accent-cyan text-black hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]" 
          : "bg-white/5 text-white border border-white/10 hover:bg-white/10",
        className
      )}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      )}
    </button>
  );
};

const TextScramble = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const [displayText, setDisplayText] = useState("");
  const chars = "!<>-_\\/[]{}—=+*^?#________";

  useEffect(() => {
    let iteration = 0;
    let interval: any = null;
    
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, index) => {
              if (index < iteration) return text[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        if (iteration >= text.length) clearInterval(interval);
        iteration += 1 / 3;
      }, 30);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay]);

  return <span>{displayText}</span>;
};

const Countdown = ({ targetDate, lang }: { targetDate: string, lang: 'ru' | 'en' }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const t = translations[lang];

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4 md:gap-8 font-display">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <span className="text-4xl md:text-7xl font-bold text-accent-cyan tabular-nums">
            {value.toString().padStart(2, '0')}
          </span>
          <span className="text-[10px] md:text-xs uppercase tracking-widest opacity-50 mt-2">
            {(t.anticipation as any).units?.[unit] || unit}
          </span>
        </div>
      ))}
    </div>
  );
};

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: any[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number; y: number; size: number; speedX: number; speedY: number; opacity: number;
      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 2;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas!.width) this.x = 0;
        if (this.x < 0) this.x = canvas!.width;
        if (this.y > canvas!.height) this.y = 0;
        if (this.y < 0) this.y = canvas!.height;
      }
      draw() {
        ctx!.fillStyle = `rgba(0, 255, 255, ${this.opacity})`;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-40" />;
};

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
      });
      gsap.to(followerRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <div ref={cursorRef} className="fixed top-0 left-0 w-2 h-2 bg-accent-cyan rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block" />
      <div ref={followerRef} className="fixed top-0 left-0 w-8 h-8 border border-accent-cyan/30 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 hidden md:block" />
    </>
  );
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<'ru' | 'en'>('ru');
  const t = translations[lang];
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cards = document.querySelectorAll('.glass-card');
      cards.forEach(card => {
        const rect = (card as HTMLElement).getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        (card as HTMLElement).style.setProperty('--mouse-x', `${x}%`);
        (card as HTMLElement).style.setProperty('--mouse-y', `${y}%`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Reveal animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      gsap.fromTo(section, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, y: 0, 
          duration: 1, 
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, [lang]);

  return (
    <div className="relative min-h-screen font-sans selection:bg-accent-cyan selection:text-black">
      <CustomCursor />
      <ParticleBackground />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-accent-blue to-accent-orange rounded-lg flex items-center justify-center">
            <Zap className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">SalesClaw</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest opacity-50">{t.nav.launch}</span>
            <span className="text-sm font-mono font-bold text-accent-orange">
              {lang === 'ru' ? '01 СЕНТЯБРЯ 2026' : 'SEPTEMBER 01, 2026'}
            </span>
          </div>
          <button 
            onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Globe className="w-5 h-5" />
          </button>
          <MagneticButton className="px-6 py-2 text-xs">
            {t.nav.reserve}
          </MagneticButton>
        </div>
        
        <button className="md:hidden p-2">
          <Globe className="w-6 h-6" onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')} />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 md:px-12 min-h-screen flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1 rounded-full bg-accent-blue/20 border border-accent-blue/30 text-accent-cyan text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-8"
        >
          {t.hero.tagline}
        </motion.div>
        
        <h1 className="font-display text-5xl md:text-8xl font-black leading-[0.9] tracking-tighter max-w-5xl mb-8">
          <TextScramble text={t.hero.headline} />
        </h1>
        
        <p className="text-lg md:text-xl text-white/60 max-w-2xl mb-12 leading-relaxed">
          {t.hero.subheadline}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mb-16">
          {t.hero.points.map((point: any, i: number) => {
            const Icon = { Brain, Database, MessageSquare, Zap }[point.icon] || CheckCircle2;
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-4 glass-card p-5 text-left border-white/5 hover:border-accent-cyan/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center shrink-0 group-hover:bg-accent-cyan/20 transition-colors">
                  <Icon className="w-5 h-5 text-accent-cyan" />
                </div>
                <span className="text-sm md:text-base font-medium text-white/80 leading-tight">{point.text}</span>
              </motion.div>
            );
          })}
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-6">
          <MagneticButton className="px-10 py-5 text-base">
            {t.hero.ctaPrimary} <ArrowRight className="w-5 h-5" />
          </MagneticButton>
          <MagneticButton variant="secondary" className="px-10 py-5 text-base">
            <Play className="w-5 h-5 fill-current" /> {t.hero.ctaSecondary}
          </MagneticButton>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 hidden xl:block animate-float">
          <div className="glass-card p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <TrendingUp className="text-emerald-500 w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-[10px] opacity-50 uppercase">Conversion Rate</div>
              <div className="text-lg font-bold">+412%</div>
            </div>
          </div>
        </div>
        <div className="absolute top-1/3 right-10 hidden xl:block animate-float" style={{ animationDelay: '2s' }}>
          <div className="glass-card p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent-orange/20 flex items-center justify-center">
              <ShieldCheck className="text-accent-orange w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-[10px] opacity-50 uppercase">CRM Hygiene</div>
              <div className="text-lg font-bold">100%</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Shift Section */}
      <section className="py-32 px-6 md:px-12 bg-gradient-to-b from-transparent to-accent-blue/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-center mb-20 tracking-tight">
            {t.shift.title}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Human */}
            <div className="glass-card p-8 md:p-12 border-red-500/10 hover:border-red-500/30 group">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-red-400 opacity-60 group-hover:opacity-100 transition-opacity">{t.shift.human.label}</h3>
                <XCircle className="text-red-500 w-8 h-8" />
              </div>
              <ul className="space-y-6">
                {t.shift.human.points.map((p, i) => (
                  <li key={i} className="flex items-center gap-4 text-white/40 group-hover:text-white/60 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* SalesClaw */}
            <div className="glass-card p-8 md:p-12 border-accent-cyan/20 hover:border-accent-cyan/50 bg-accent-cyan/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-cyan/10 blur-3xl" />
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-accent-cyan">{t.shift.claw.label}</h3>
                <CheckCircle2 className="text-accent-cyan w-8 h-8" />
              </div>
              <ul className="space-y-6">
                {t.shift.claw.points.map((p, i) => (
                  <li key={i} className="flex items-center gap-4 text-white font-medium">
                    <div className="w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_10px_rgba(0,255,255,1)]" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section (Bento Grid) */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <h2 className="font-display text-4xl md:text-7xl font-bold max-w-2xl tracking-tighter leading-none">
              {t.skills.title}
            </h2>
            <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center animate-spin-slow">
              <Zap className="text-accent-cyan w-8 h-8" />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Card 1: Large */}
            <div className="md:col-span-2 md:row-span-2 glass-card p-8 md:p-12 group relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/10 blur-3xl" />
              <div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-orange p-[1px] mb-10 group-hover:scale-110 transition-transform duration-500">
                  <div className="w-full h-full rounded-2xl bg-bg flex items-center justify-center">
                    <Brain className="text-white w-8 h-8" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-6 group-hover:text-accent-cyan transition-colors">{t.skills.card1.title}</h3>
                <p className="text-white/60 leading-relaxed text-lg max-w-xl">{t.skills.card1.desc}</p>
              </div>
              <div className="mt-12 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 2 }}
                  className="h-full bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-orange"
                />
              </div>
            </div>

            {/* Card 2 */}
            <div className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-accent-cyan/10 transition-colors">
                  <MessageSquare className="text-accent-cyan w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">{t.skills.card2.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{t.skills.card2.desc}</p>
              </div>
              <div className="flex items-center gap-2 text-accent-cyan text-xs font-bold uppercase tracking-widest mt-6">
                <span>Active Channels</span>
                <div className="flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-accent-cyan animate-pulse" />
                  <div className="w-1 h-1 rounded-full bg-accent-cyan animate-pulse delay-75" />
                  <div className="w-1 h-1 rounded-full bg-accent-cyan animate-pulse delay-150" />
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-accent-orange/10 transition-colors">
                  <Database className="text-accent-orange w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">{t.skills.card3.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{t.skills.card3.desc}</p>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden mt-6">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1.5 }}
                  className="h-full bg-accent-orange"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Section (Bento Grid) */}
      <section className="py-32 px-6 md:px-12 bg-accent-blue/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-7xl font-bold mb-8 tracking-tighter">
              {t.analytics.title}
            </h2>
            <p className="text-lg text-white/60 leading-relaxed max-w-2xl mx-auto">
              {t.analytics.desc}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[240px]">
            {/* Main Visualizer */}
            <div className="md:col-span-8 md:row-span-2 glass-card p-2 relative overflow-hidden border-white/20">
              <img 
                src="https://picsum.photos/seed/dashboard/1200/800?blur=2" 
                alt="Dashboard" 
                className="w-full h-full object-cover rounded-2xl opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="glass p-6 rounded-2xl flex items-center justify-between backdrop-blur-xl border-white/10">
                  <div className="flex gap-3">
                    <div className="w-3 h-12 bg-accent-cyan rounded-full animate-pulse" />
                    <div className="w-3 h-16 bg-accent-orange rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="w-3 h-10 bg-accent-blue rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                  <div className="text-right">
                    <div className="text-xs opacity-50 uppercase tracking-widest mb-1">{(t.analytics as any).liveIntel}</div>
                    <div className="text-xl font-mono font-bold text-accent-cyan">AGENT_CORE_v2.06</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics Items */}
            {t.analytics.items.map((item, i) => (
              <div key={i} className={cn(
                "glass-card p-8 flex flex-col justify-between group",
                i === 0 ? "md:col-span-4 md:row-span-1" : "md:col-span-4 md:row-span-1"
              )}>
                <div>
                  <h3 className="text-accent-cyan font-bold text-lg mb-4 group-hover:translate-x-2 transition-transform">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
                <div className="flex justify-end">
                  <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-accent-cyan transition-colors" />
                </div>
              </div>
            ))}

            {/* Extra Stat Card */}
            <div className="md:col-span-4 md:row-span-1 glass-card p-8 flex flex-col justify-center items-center text-center bg-accent-orange/5 border-accent-orange/20">
              <div className="text-5xl font-display font-black text-accent-orange mb-2">99.9%</div>
              <div className="text-xs uppercase tracking-[0.3em] opacity-50">{(t.analytics as any).accuracy}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-blue/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-center mb-24 tracking-tight">
            {t.process.title}
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />
            
            {t.process.steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-full glass flex items-center justify-center mb-8 group-hover:border-accent-cyan/50 transition-all duration-500 group-hover:scale-110">
                  <span className="text-2xl font-display font-bold text-accent-cyan">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-accent-cyan transition-colors">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Anticipation Section */}
      <section className="py-32 px-6 md:px-12 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl md:text-4xl font-bold mb-12 opacity-80">
            {t.anticipation.title}
          </h2>
          
          <div className="flex justify-center mb-24">
            <Countdown targetDate="2026-09-01T00:00:00" lang={lang} />
          </div>
          
          <div className="pt-20 border-t border-white/5">
            <p className="text-[10px] uppercase tracking-[0.4em] opacity-40 mb-12">{t.anticipation.trusted}</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              {['VOLT', 'AETHER', 'NEXUS', 'ORBIT'].map(logo => (
                <span key={logo} className="text-2xl md:text-4xl font-display font-black tracking-tighter">{logo}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="py-32 px-6 md:px-12 bg-gradient-to-t from-accent-blue/20 to-transparent border-t border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-7xl font-bold mb-12 tracking-tighter leading-none">
            {t.footer.title}
          </h2>
          
          <MagneticButton className="px-12 py-6 text-lg md:text-xl">
            {t.footer.cta} <ChevronRight className="w-6 h-6" />
          </MagneticButton>
          
          <div className="mt-32 flex flex-col md:flex-row items-center justify-between gap-8 pt-8 border-t border-white/5 opacity-40 text-[10px] uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>© 2026 SalesClaw Agentic Systems</span>
            </div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-accent-cyan transition-colors">{(t.footer as any).privacy}</a>
              <a href="#" className="hover:text-accent-cyan transition-colors">{(t.footer as any).terms}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Custom Styles for Spin */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
}
