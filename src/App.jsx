import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Иконки
const YouTubeIcon = () => (<svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>);
const TelegramIcon = () => (<svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.223-.548.223l.188-2.85 5.18-4.686c.223-.195-.054-.285-.346-.096l-6.405 4.042-2.76-.86c-.6-.188-.615-.6.128-.893l10.796-4.158c.495-.195.938.113.767.896z"/></svg>);
const TikTokIcon = () => (<svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z"/></svg>);
const InstagramIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>);

export default function ShamanApp() {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({ title: "", price: "" });
  const [isOfferOpen, setIsOfferOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  const fadeUp = {

    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const openPayment = (title, price) => {
    setSelectedProduct({ title, price });
    setIsPaymentOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-300 font-sans selection:bg-yellow-500 selection:text-black overflow-x-hidden">
      
      {/* === СЛОЖНЫЙ ФОН === */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] z-0"></div>
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-yellow-500/10 blur-[120px] rounded-full pointer-events-none z-0 mix-blend-screen"></div>

      {/* HEADER */}
      <header className="fixed top-0 w-full z-50 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-500 flex items-center justify-center transform -skew-x-12">
              <span className="font-black text-black text-xl tracking-tighter">ШХ</span>
            </div>
            <span className="font-black text-white text-xl tracking-widest uppercase">Шаман Хард</span>
          </div>
          <nav className="hidden md:flex gap-6 text-xs font-bold uppercase tracking-widest text-zinc-500">
            <a href="#links" className="hover:text-yellow-500 transition-colors">Ресурсы</a>
            <a href="#materials" className="hover:text-white transition-colors">Материалы</a>
          </nav>
        </div>
      </header>

      <main className="pt-24 pb-20 relative z-10">
       
       {/* === БЛОК 1: ГЛАВНЫЙ ЭКРАН (TAPLINK HUB) === */}
        <section id="links" className="max-w-5xl mx-auto px-6 pt-12 pb-16 flex flex-col items-center md:items-start text-center md:text-left relative">
          
          <div className="absolute top-10 right-10 w-32 h-32 bg-yellow-500/10 blur-[60px] rounded-full pointer-events-none"></div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="w-full">
            
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-6 mt-4">
              Если не научил отец <br />
              <span className="text-yellow-500">— научу я</span>
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-400 max-w-xl mb-8 font-medium border-l-4 border-yellow-500 pl-4">
              База для каждого мужика ( и не только ). Инструменты, ремонт и мужской лайфстайл без заумной херни.
            </p>

            {/* === НОВЫЙ БЛОК СТАТИСТИКИ === */}
            <div className="flex flex-wrap md:flex-nowrap gap-3 mb-10 w-full max-w-2xl">
              <div className="flex-1 bg-zinc-900/50 border border-zinc-800/80 p-4 border-l-2 border-l-yellow-500">
                <div className="text-2xl md:text-3xl font-black text-white mb-1">399k<span className="text-yellow-500">+</span></div>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">TikTok</div>
              </div>
              <div className="flex-1 bg-zinc-900/50 border border-zinc-800/80 p-4 border-l-2 border-l-yellow-500">
                <div className="text-2xl md:text-3xl font-black text-white mb-1">170k<span className="text-yellow-500">+</span></div>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Instagram</div>
              </div>
              <div className="flex-1 bg-zinc-900/50 border border-zinc-800/80 p-4 border-l-2 border-l-yellow-500">
                <div className="text-2xl md:text-3xl font-black text-white mb-1">100k<span className="text-yellow-500">+</span></div>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">YouTube</div>
              </div>
            </div>

{/* === КНОПКА ДОНАТА (CloudTips) === */}
            <motion.div variants={fadeUp} className="mb-12 w-full flex justify-center md:justify-start">
              <motion.div 
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsDonateOpen(true)}
                className="group relative inline-flex items-center gap-4 px-2 pr-8 py-2 bg-[#0E0E11] border border-zinc-800 hover:border-yellow-500/50 transition-all rounded-full overflow-hidden shadow-[0_0_15px_rgba(234,179,8,0.05)] hover:shadow-[0_0_30px_rgba(234,179,8,0.15)] cursor-pointer"
              >
                <div className="absolute inset-0 bg-yellow-500/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                
                {/* Увеличенный черный круг с рублем */}
                <div className="relative z-10 w-12 h-12 bg-[#050505] border border-yellow-500/30 flex items-center justify-center rounded-full text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)] group-hover:scale-105 group-hover:border-yellow-500 group-hover:shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all">
                  <span className="text-xl font-black">₽</span>
                </div>
                
                <div className="relative z-10 text-left">
                  <div className="text-white font-bold uppercase tracking-widest text-xs">Поддержать рублём</div>
                </div>
              </motion.div>
            </motion.div>

            {/* СЕТКА СОЦСЕТЕЙ (С реальными ссылками) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              
              {/* Telegram - Лайв-канал */}
              <motion.a 
                whileTap={{ scale: 0.98 }}
                href="https://t.me/shamanhard"
                target="_blank" rel="noopener noreferrer"
                className="group relative flex items-center justify-between p-6 bg-zinc-900 border border-zinc-800 md:hover:border-blue-500 transition-colors overflow-hidden"
              >
                <div className="absolute inset-0 bg-blue-500/5 -translate-x-full md:group-hover:translate-x-0 transition-transform duration-500"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="text-blue-500"><TelegramIcon /></div>
                  <div className="text-left">
                    <h3 className="text-white font-black text-xl uppercase tracking-tight">Лайв-канал</h3>
                    <p className="text-zinc-500 text-sm font-mono mt-1">/ База знаний и чат</p>
                  </div>
                </div>
                <div className="text-zinc-600 md:group-hover:text-blue-500 transform md:group-hover:translate-x-2 transition-all">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </motion.a>

              {/* YouTube */}
              <motion.a 
                whileTap={{ scale: 0.98 }}
                href="https://youtube.com/@shamanhard?si=N5XNt3r8EmN5wuhV"
                target="_blank" rel="noopener noreferrer"
                className="group relative flex items-center justify-between p-6 bg-zinc-900 border border-zinc-800 md:hover:border-red-500 transition-colors overflow-hidden"
              >
                <div className="absolute inset-0 bg-red-500/5 -translate-x-full md:group-hover:translate-x-0 transition-transform duration-500"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="text-red-500"><YouTubeIcon /></div>
                  <div className="text-left">
                    <h3 className="text-white font-black text-xl uppercase tracking-tight">YouTube</h3>
                    <p className="text-zinc-500 text-sm font-mono mt-1">/ Большие обзоры</p>
                  </div>
                </div>
                <div className="text-zinc-600 md:group-hover:text-red-500 transform md:group-hover:translate-x-2 transition-all">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </motion.a>

              {/* TikTok */}
              <motion.a 
                whileTap={{ scale: 0.98 }}
                href="https://www.tiktok.com/@shaman_hard?_r=1&_t=ZS-97VYxGtJAM0"
                target="_blank" rel="noopener noreferrer"
                className="group relative flex items-center justify-between p-6 bg-zinc-900 border border-zinc-800 md:hover:border-white transition-colors overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/5 -translate-x-full md:group-hover:translate-x-0 transition-transform duration-500"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="text-white"><TikTokIcon /></div>
                  <div className="text-left">
                    <h3 className="text-white font-black text-xl uppercase tracking-tight">TikTok</h3>
                    <p className="text-zinc-500 text-sm font-mono mt-1">/ Коротко и по делу</p>
                  </div>
                </div>
                <div className="text-zinc-600 md:group-hover:text-white transform md:group-hover:translate-x-2 transition-all">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </motion.a>

              {/* Instagram */}
              <motion.a 
                whileTap={{ scale: 0.98 }}
                href="https://www.instagram.com/shaman_hard?igsh=M3hla2JmbGd4ZXA4&utm_source=qr"
                target="_blank" rel="noopener noreferrer"
                className="group relative flex items-center justify-between p-6 bg-zinc-900 border border-zinc-800 md:hover:border-pink-500 transition-colors overflow-hidden"
              >
                <div className="absolute inset-0 bg-pink-500/5 -translate-x-full md:group-hover:translate-x-0 transition-transform duration-500"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="text-pink-500"><InstagramIcon /></div>
                  <div className="text-left">
                    <h3 className="text-white font-black text-xl uppercase tracking-tight">Instagram</h3>
                    <p className="text-zinc-500 text-sm font-mono mt-1">/ Лайфстайл</p>
                  </div>
                </div>
                <div className="text-zinc-600 md:group-hover:text-pink-500 transform md:group-hover:translate-x-2 transition-all">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </motion.a>

            </div>
          </motion.div>
        </section>

        {/* БЕГУЩАЯ СТРОКА */}
        <div className="w-full overflow-hidden bg-yellow-500 py-3 flex relative z-20 border-y border-zinc-800">
           <div className="whitespace-nowrap flex gap-8 animate-[marquee_20s_linear_infinite] font-black text-black uppercase tracking-[0.2em] text-sm">
               {[...Array(10)].map((_, i) => (
                 <span key={i} className="flex items-center gap-8">
                   <span>Официальный сайт</span>
                   <span className="w-2 h-2 bg-black rounded-full"></span>
                   <span>Шаман Хард</span>
                   <span className="w-2 h-2 bg-black rounded-full"></span>
                 </span>
               ))}
           </div>
        </div>

        {/* === БЛОК 2: МАТЕРИАЛЫ === */}
        <section id="materials" className="max-w-5xl mx-auto px-6 py-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">Материалы</h2>
              <div className="flex-1 h-[1px] bg-zinc-800 hidden md:block"></div>
            </div>

            {/* ВЕРХНИЙ РЯД */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              
              <div className="bg-[#0E0E11] border border-zinc-800 hover:border-zinc-700 transition-colors p-6 md:p-8 relative overflow-hidden group flex flex-col h-full">
                <div className="inline-block px-2 py-1 bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono mb-4 uppercase tracking-widest w-max">
                  PDF / VOL. 1
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-3">
                  Гайд: <span className="text-yellow-500">Сварка с нуля</span>
                </h3>
                <p className="text-zinc-500 text-sm mb-8 flex-1">
                  Первый аппарат, первый шов, первый результат
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-2xl font-black text-white">750 ₽</div>
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openPayment("Гайд: Сварка с нуля", "750")}
                    className="group/btn relative px-6 py-3 bg-[#18181B] border border-zinc-800 md:hover:border-yellow-500 text-white md:hover:text-yellow-500 font-bold uppercase tracking-wider text-xs transition-colors overflow-hidden rounded-md"
                  >
                    <span className="absolute inset-0 w-full h-full bg-white/10 -translate-x-full md:group-hover/btn:animate-[shimmer_1.5s_infinite]"></span>
                    <span className="relative">Забрать</span>
                  </motion.button>
                </div>
              </div>

              <div className="bg-[#0E0E11] border border-zinc-800 hover:border-zinc-700 transition-colors p-6 md:p-8 relative overflow-hidden group flex flex-col h-full">
                <div className="inline-block px-2 py-1 bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-400 font-mono mb-4 uppercase tracking-widest w-max">
                  PDF / VOL. 2
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-3">
                  Гайд: <span className="text-yellow-500">Стартовый набор инструмента</span>
                </h3>
                <p className="text-zinc-500 text-sm mb-8 flex-1">
                 Что точно надо купить, а что может подождать?
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-2xl font-black text-white">500 ₽</div>
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openPayment("Гайд: Стартовый набор инструмента", "500")}
                    className="group/btn relative px-6 py-3 bg-[#18181B] border border-zinc-800 md:hover:border-yellow-500 text-white md:hover:text-yellow-500 font-bold uppercase tracking-wider text-xs transition-colors overflow-hidden rounded-md"
                  >
                    <span className="absolute inset-0 w-full h-full bg-white/10 -translate-x-full md:group-hover/btn:animate-[shimmer_1.5s_infinite]"></span>
                    <span className="relative">Забрать</span>
                  </motion.button>
                </div>
              </div>

            </div>

            {/* НИЖНИЙ РЯД: КОМБО (БРУТАЛЬНЫЙ КЕЙС - ИСПРАВЛЕНА ВЫСОТА НА МОБИЛЬНЫХ) */}
            <div className="bg-[#121214] border-2 border-yellow-500/50 p-6 md:p-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 blur-[80px] pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row gap-4 md:gap-8 justify-between items-center relative z-10">
                <div className="flex-1 w-full">
                  <div className="inline-block px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 text-[10px] md:text-xs text-yellow-500 font-bold mb-3 md:mb-4 uppercase tracking-widest">
                    🔥 Комбо: Полная База
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3 md:mb-4 leading-[1]">
                    Все гайды <br className="hidden md:block"/> в одном
                  </h3>
                  <p className="text-zinc-400 text-sm md:text-base max-w-md mb-6 md:mb-8">
                    Полный арсенал знаний. Руководство по инструменту + гайд по сварке <b>Выгоднее, чем брать по отдельности.</b>
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6">
                    {/* Цена теперь выводится ПЕРЕД кнопкой на мобильных для правильной иерархии */}
                    <div className="flex items-end gap-3 order-1 sm:order-2">
                      <div className="text-3xl font-black text-white">1 000 ₽</div>
                      <div className="text-sm font-bold text-zinc-600 line-through mb-1">1 980 ₽</div>
                    </div>
                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openPayment("Комбо: Полная База", "1 000")}
                      className="order-2 sm:order-1 group/btn relative inline-flex items-center justify-center px-8 py-4 bg-yellow-500 text-black font-black uppercase tracking-widest text-sm overflow-hidden w-full sm:w-auto rounded-lg"
                    >
                      <span className="absolute inset-0 w-full h-full bg-white/30 -translate-x-full md:group-hover/btn:animate-[shimmer_1.5s_infinite] skew-x-[-20deg]"></span>
                      <span className="relative">Получить доступ</span>
                    </motion.button>
                  </div>
                </div>

                {/* 3D Визуализация комбо - КОМПАКТНАЯ НА МОБИЛЬНЫХ */}
                <div className="relative w-full md:w-[280px] h-[160px] md:h-[260px] mt-4 md:mt-0 flex items-center justify-center">
                  
                  {/* Задняя книга */}
                  <div className="absolute right-[10%] md:right-0 w-[130px] md:w-[200px] aspect-[1/1.3] bg-[#0A0A0C] border border-zinc-700 p-3 md:p-5 shadow-2xl transform rotate-6 translate-x-2 translate-y-2 md:translate-x-4 md:translate-y-4 flex flex-col justify-between z-0 opacity-80">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-zinc-700 flex items-center justify-center transform -skew-x-12"><span className="font-black text-black text-[7px] md:text-[10px]">ШХ</span></div>
                    <div className="text-right">
                      <h3 className="text-base md:text-xl font-black text-white uppercase tracking-tighter">Инструменты</h3>
                    </div>
                  </div>

                  {/* Передняя книга */}
                  <div className="absolute left-[10%] md:left-0 w-[130px] md:w-[200px] aspect-[1/1.3] bg-[#121214] border border-zinc-600 p-3 md:p-5 shadow-[0_10px_30px_rgba(0,0,0,0.8)] md:shadow-[0_20px_50px_rgba(0,0,0,0.8)] transform -rotate-3 transition-transform md:group-hover:rotate-0 flex flex-col justify-between z-10">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none"></div>
                    <div className="flex justify-between items-start">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-yellow-500 flex items-center justify-center transform -skew-x-12"><span className="font-black text-black text-[8px] md:text-xs">ШХ</span></div>
                      <div className="font-mono text-zinc-500 text-[6px] md:text-[8px] tracking-widest">VOL. 01</div>
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter text-center">Сварка</h3>
                    <div className="font-mono text-[5px] md:text-[8px] text-zinc-500 border-t border-zinc-800 pt-1 md:pt-2">EDITION 2026</div>
                  </div>

                </div>
              </div>
            </div>

          </motion.div>
        </section>

        {/* === БЛОК 3: ОТЗЫВЫ (КОМПАКТНАЯ ВЫСОТА) === */}
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <div className="relative border border-zinc-800 bg-[#0E0E11] p-6 md:p-16 overflow-hidden flex flex-col items-center justify-center min-h-[280px] md:min-h-[400px] rounded-sm">
            
            {/* Имитация отзывов */}
            <div className="absolute inset-0 p-6 md:p-8 grid grid-cols-2 gap-4 filter blur-[8px] opacity-30 pointer-events-none select-none">
              <div className="bg-zinc-800 p-4 rounded"><div className="w-1/2 h-4 bg-zinc-600 mb-2"></div><div className="w-full h-12 bg-zinc-700"></div></div>
              <div className="bg-zinc-800 p-4 rounded"><div className="w-1/3 h-4 bg-zinc-600 mb-2"></div><div className="w-full h-16 bg-zinc-700"></div></div>
            </div>

            {/* Плашка с объяснением */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="relative z-10 bg-[#09090B] border-2 border-yellow-500 p-6 md:p-10 max-w-xl text-center shadow-[0_0_50px_rgba(234,179,8,0.1)] rounded-md"
            >
              <div className="w-10 h-10 md:w-12 h-12 bg-yellow-500 flex items-center justify-center mx-auto mb-4 md:mb-6 transform rotate-45 rounded-sm">
                 <span className="transform -rotate-45 text-black font-black text-lg md:text-xl">!</span>
              </div>
              <h3 className="text-xl md:text-2xl font-black text-white uppercase mb-3 md:mb-4">Раздел с отзывами</h3>
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-6">
                Здесь мы сверстаем красивую карусель с реальными отзывами твоих учеников из Telegram. 
                Социальное доказательство сразу на сайте повышает конверсию на 20-40%.
              </p>
              <span className="text-[10px] md:text-xs font-mono text-yellow-500 uppercase tracking-widest border-b border-yellow-500/30 pb-1">Драфт-блок</span>
            </motion.div>
          </div>
        </section>

      </main>

      {/* ФУТЕР И КОНТАКТЫ */}
      <footer className="border-t border-zinc-900 bg-[#050505] py-12 relative z-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center">
          
          {/* Кнопка рекламы и сотрудничества */}
          <motion.a 
            whileTap={{ scale: 0.95 }}
            href="https://t.me/Vlad_Shaman28"
            target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-6 py-4 bg-[#0E0E11] border border-zinc-800 hover:border-yellow-500 transition-colors rounded-lg mb-10"
          >
            <div className="text-zinc-500 group-hover:text-yellow-500 transition-colors">
              <TelegramIcon />
            </div>
            <span className="text-zinc-300 group-hover:text-white font-bold uppercase tracking-widest text-xs transition-colors">
              По вопросам рекламы и сотрудничества
            </span>
          </motion.a>

          {/* Ссылки на документы */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <button onClick={() => setIsOfferOpen(true)} className="text-zinc-600 hover:text-white text-[10px] font-mono uppercase tracking-widest transition-colors border-b border-transparent hover:border-white pb-0.5">
              Договор оферты
            </button>
            <button onClick={() => setIsOfferOpen(true)} className="text-zinc-600 hover:text-white text-[10px] font-mono uppercase tracking-widest transition-colors border-b border-transparent hover:border-white pb-0.5">
              Политика конфиденциальности
            </button>
          </div>

          {/* Копирайт */}
          <p className="text-zinc-700 font-mono text-[10px] uppercase tracking-[0.2em]">
            Прототип разработан командой <span className="text-zinc-400 font-bold">WhiTeam</span>
          </p>
        </div>
      </footer>

      {/* === ПОПАП ОПЛАТЫ === */}
      <AnimatePresence>
        {isPaymentOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
              onClick={() => setIsPaymentOpen(false)}
            />
            <motion.div 
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:w-full max-w-md w-full bg-[#121214] border border-zinc-800 md:rounded-2xl rounded-t-3xl z-[101] p-6 shadow-2xl"
            >
              <div className="w-12 h-1.5 bg-zinc-800 rounded-full mx-auto mb-8 md:hidden"></div>
              
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">Оформление заказа</h3>
                  <p className="text-zinc-500 text-sm">{selectedProduct.title}</p>
                </div>
                <button onClick={() => setIsPaymentOpen(false)} className="text-zinc-500 hover:text-white bg-zinc-900 w-8 h-8 flex items-center justify-center rounded-full">
                  ✕
                </button>
              </div>

              <div className="bg-black border border-zinc-800 p-4 rounded-xl mb-6 flex justify-between items-center">
                <span className="text-zinc-400">К оплате:</span>
                <span className="text-white font-black text-2xl">{selectedProduct.price} ₽</span>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-xl mb-6">
                <p className="text-yellow-500/90 text-xs font-mono leading-relaxed">
                  // Здесь будет встроен твой виджет Продамус. Клиент введет данные прямо тут, без перехода на другие вкладки. А после успешной оплаты бот сразу выдаст ему доступ.
                </p>
              </div>

              <motion.button 
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsPaymentOpen(false)}
                className="w-full py-4 bg-white text-black font-black uppercase tracking-wider rounded-xl mb-3"
              >
                Оплатить через Продамус
              </motion.button>
              <p className="text-center text-[10px] text-zinc-600 uppercase tracking-widest">Безопасная оплата</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>

{/* === ПОПАП ДОНАТА (ЗАГЛУШКА) === */}
      <AnimatePresence>
        {isDonateOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
              onClick={() => setIsDonateOpen(false)}
            />
            <motion.div 
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:w-full max-w-md w-full bg-[#121214] border border-zinc-800 md:rounded-2xl rounded-t-3xl z-[101] p-6 shadow-2xl"
            >
              <div className="w-12 h-1.5 bg-zinc-800 rounded-full mx-auto mb-6 md:hidden"></div>
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-white font-black text-xl uppercase tracking-tight mb-1">Донат</h3>
                  <p className="text-zinc-500 text-sm font-mono">/ Поддержка проекта</p>
                </div>
                <button onClick={() => setIsDonateOpen(false)} className="text-zinc-500 hover:text-white bg-zinc-900 w-8 h-8 flex items-center justify-center rounded-full transition-colors">
                  ✕
                </button>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 p-6 rounded-xl mb-6 text-center">
                <div className="w-12 h-12 bg-yellow-500 flex items-center justify-center mx-auto mb-4 rounded-lg transform rotate-3">
                  <span className="text-black font-black text-2xl">₽</span>
                </div>
                <h4 className="text-white font-bold text-lg mb-2">Интеграция CloudTips</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Здесь будет настроена прямая ссылка на твою страницу CloudTips. Пользователь сможет в один клик перейти туда и перевести любую сумму на развитие канала и новые инструменты.
                </p>
              </div>

              <motion.button 
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsDonateOpen(false)}
                className="w-full py-4 bg-white text-black font-black uppercase tracking-wider rounded-xl hover:bg-zinc-200 transition-colors text-sm"
              >
                Понятно, закрыть
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* === ПОПАП ОФЕРТЫ (ЗАГЛУШКА) === */}
      <AnimatePresence>
        {isOfferOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
              onClick={() => setIsOfferOpen(false)}
            />
            <motion.div 
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 md:left-1/2 md:-translate-x-1/2 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:w-full max-w-md w-full bg-[#121214] border border-zinc-800 md:rounded-2xl rounded-t-3xl z-[101] p-6 shadow-2xl"
            >
              <div className="w-12 h-1.5 bg-zinc-800 rounded-full mx-auto mb-6 md:hidden"></div>
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-white font-black text-xl uppercase tracking-tight mb-1">Документы</h3>
                  <p className="text-zinc-500 text-sm font-mono">/ Юридическая информация</p>
                </div>
                <button onClick={() => setIsOfferOpen(false)} className="text-zinc-500 hover:text-white bg-zinc-900 w-8 h-8 flex items-center justify-center rounded-full transition-colors">
                  ✕
                </button>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 p-6 rounded-xl mb-6 text-center">
                <div className="w-12 h-12 bg-yellow-500 flex items-center justify-center mx-auto mb-4 rounded-lg transform rotate-3">
                  <svg className="w-6 h-6 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
                <h4 className="text-white font-bold text-lg mb-2">Блок для юристов</h4>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Здесь мы разместим полный текст договора оферты, политику обработки персональных данных и реквизиты. Это обязательное условие для легального приема платежей через онлайн-кассу.
                </p>
              </div>

              <motion.button 
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsOfferOpen(false)}
                className="w-full py-4 bg-white text-black font-black uppercase tracking-wider rounded-xl hover:bg-zinc-200 transition-colors text-sm"
              >
                Понятно, закрыть
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style jsx global>{`
        /* Плавный скролл и скрытие стандартного скроллбара для Firefox/IE */
        html { 
          scroll-behavior: smooth; 
          scrollbar-width: none; 
          -ms-overflow-style: none; 
        }
        /* Скрытие скроллбара для Chrome, Safari, Opera */
        ::-webkit-scrollbar {
          display: none;
        }
        
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}