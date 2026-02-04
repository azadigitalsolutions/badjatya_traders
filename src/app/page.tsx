'use client';

import React, { useState, useEffect, useRef, memo } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue, MotionValue } from 'framer-motion';
import { ArrowRight, TrendingUp, MessageCircle, Sparkles, Droplets, Leaf, Send, Cpu, ShieldCheck } from 'lucide-react';

// --- Types ---
type Page = 'home' | 'catalog' | 'legacy' | 'future' | 'contact';

interface Product {
  id: string;
  name: string;
  description: string;
  category: 'Tea' | 'Dairy' | 'Gourmet';
  icon: React.ReactNode;
}

// --- Constants ---
const CONTACT_NUMBER = "9826099115";
const WHATSAPP_URL = `https://wa.me/91${CONTACT_NUMBER}`;

const PRODUCTS: Product[] = [
  { id: 'mahak-chai', name: 'Mahak Chai', description: 'Our signature blend of heritage and aroma, sourced from the finest estates for a perfect morning.', category: 'Tea', icon: <Leaf size={48} strokeWidth={1} /> },
  { id: 'pure-ghee', name: 'Pure Desi Ghee', description: 'Traditional slow-cooked purity, crafted using the ancient Bilona method to retain natural nutrients.', category: 'Dairy', icon: <Droplets size={48} strokeWidth={1} /> },
  { id: 'dry-fruits', name: 'Premium Dry Fruits', description: 'Handpicked nutrition including jumbo almonds and buttery cashews for the health-conscious elite.', category: 'Gourmet', icon: <Sparkles size={48} strokeWidth={1} /> }
];

// --- High Performance Hooks ---
const useMousePosition = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return { mouseX, mouseY };
};

// --- Memoized UI Components ---
const CustomCursor = memo(({ mouseX, mouseY }: { mouseX: MotionValue<number>, mouseY: MotionValue<number> }) => {
  const cursorX = useSpring(mouseX, { damping: 30, stiffness: 300, mass: 0.5 });
  const cursorY = useSpring(mouseY, { damping: 30, stiffness: 300, mass: 0.5 });

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full bg-[#B8860B] mix-blend-difference pointer-events-none z-[999] hidden md:block will-change-transform"
      style={{ x: cursorX, y: cursorY, translateX: "-50%", translateY: "-50%" }}
    />
  );
});

const BackgroundLayers = memo(() => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#FCF8F4] pointer-events-none">
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/paper-fibers.png")' }} />
    </div>
  );
});

const MagneticButton = ({ children, onClick, active }: { children: React.ReactNode, onClick: () => void, active: boolean }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 25, stiffness: 200 });
  const springY = useSpring(y, { damping: 25, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      x.set((e.clientX - (rect.left + rect.width / 2)) * 0.35);
      y.set((e.clientY - (rect.top + rect.height / 2)) * 0.35);
    }
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] relative z-10 transition-colors duration-300 ${
        active ? 'text-[#FCF8F4]' : 'text-[#3E2723]/60 hover:text-[#3E2723]'
      }`}
    >
      {active && (
        <motion.div
          layoutId="nav-pill"
          className="absolute inset-0 bg-[#3E2723] rounded-full -z-10"
          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
        />
      )}
      {children}
    </motion.button>
  );
};

// --- View Definitions ---

const HeroView = () => (
  <motion.section 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="min-h-screen flex items-center justify-center text-center px-10"
  >
    <div className="relative z-10 will-change-transform">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-8 flex items-center justify-center gap-4">
        <div className="w-8 h-[1px] bg-[#B8860B]/20" />
        <span className="text-[#B8860B] uppercase tracking-[0.6em] text-[10px] font-black">Indore's Premier Trading House</span>
        <div className="w-8 h-[1px] bg-[#B8860B]/20" />
      </motion.div>
      <h1 className="text-[12vw] leading-[0.8] font-serif text-[#3E2723] tracking-tighter mb-12 select-none">
        <span className="block overflow-hidden">
            <motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="block">TRADING</motion.span>
        </span>
        <span className="block overflow-hidden italic font-light text-[#3E2723]/40">
            <motion.span initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="block">HERITAGE</motion.span>
        </span>
      </h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="text-xl md:text-2xl text-[#3E2723]/60 font-serif italic max-w-xl mx-auto">
        A seven-decade legacy of sourcing purity and delivering trust.
      </motion.p>
    </div>
  </motion.section>
);

const CatalogView = () => (
  <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-44 pb-24 px-10 max-w-7xl mx-auto">
    <div className="mb-20 flex flex-col md:flex-row justify-between items-end border-b border-[#3E2723]/10 pb-12 gap-8">
      <div>
        <span className="text-[10px] font-black tracking-[0.5em] text-[#B8860B] uppercase mb-4 block">Gourmet Collections</span>
        <h2 className="text-6xl md:text-7xl font-serif tracking-tighter text-[#3E2723]">The Vault</h2>
      </div>
      <p className="max-w-[300px] md:text-right text-[#3E2723]/40 font-serif italic text-sm">A minimalist curation of our finest commodities.</p>
    </div>
    <div className="grid grid-cols-1 gap-6">
      {PRODUCTS.map((product) => (
        <motion.div
          key={product.id}
          whileHover={{ x: 10 }}
          className="group bg-white/40 border border-[#3E2723]/5 p-8 md:p-12 rounded-[40px] flex flex-col md:flex-row items-center gap-12 transition-colors hover:bg-white/60 will-change-transform"
        >
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center relative group-hover:bg-[#3E2723] transition-colors duration-500 flex-shrink-0">
             <div className="absolute inset-0 rounded-full border border-dashed border-[#3E2723]/10 group-hover:scale-110 transition-transform duration-500" />
             <div className="relative z-10 text-[#3E2723] group-hover:text-white transition-colors duration-500">{product.icon}</div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <span className="text-[9px] font-black tracking-[0.4em] text-[#B8860B] uppercase mb-2 block">{product.category}</span>
            <h3 className="text-3xl md:text-4xl font-serif text-[#3E2723] mb-4 tracking-tighter">{product.name}</h3>
            <p className="text-[#3E2723]/50 font-serif italic text-lg">{product.description}</p>
          </div>
          <button className="px-8 py-4 bg-[#3E2723] text-white rounded-full text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 hover:bg-[#B8860B] transition-colors">
            Inquire <ArrowRight size={14} />
          </button>
        </motion.div>
      ))}
    </div>
  </motion.section>
);

const LegacyView = () => (
  <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-44 pb-24 px-10 max-w-5xl mx-auto">
    <div className="text-center mb-32">
      <span className="text-[9px] font-black uppercase tracking-[0.4em] text-[#B8860B] mb-8 block">Our Roots</span>
      <h2 className="text-6xl md:text-8xl font-serif text-[#3E2723] tracking-tighter mb-8 leading-none">76 Years of <br/><span className="italic text-[#B8860B] font-light">Purity</span></h2>
    </div>
    <div className="space-y-32 relative">
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#3E2723]/5 -translate-x-1/2" />
      {[
        { year: '1950', title: 'Founding', text: 'Started with Pure Desi Ghee in the heart of Indore.' },
        { year: '1982', title: 'Diversification', text: 'Mastered the art of Tea blending and distribution.' },
        { year: '2026', title: 'Modern Era', text: 'Expanding into digital asset management and gourmet export.' }
      ].map((m, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`flex items-center gap-12 md:gap-24 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
          <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
            <h4 className="text-5xl font-serif text-[#B8860B] mb-2">{m.year}</h4>
            <h5 className="font-black uppercase tracking-widest text-[10px] text-[#3E2723] mb-4">{m.title}</h5>
            <p className="text-lg font-serif italic text-[#3E2723]/40">{m.text}</p>
          </div>
          <div className="w-4 h-4 rounded-full bg-[#3E2723] relative z-10 border-4 border-[#FCF8F4]" />
          <div className="flex-1 hidden md:block" />
        </motion.div>
      ))}
    </div>
  </motion.section>
);

const FutureView = () => (
  <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-44 px-10 min-h-screen flex items-center justify-center">
    <div className="max-w-5xl w-full bg-[#3E2723] rounded-[80px] p-16 md:p-24 text-[#FCF8F4] text-center relative overflow-hidden shadow-2xl">
        <motion.div 
            animate={{ opacity: [0.05, 0.1, 0.05] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 bg-gradient-to-br from-[#B8860B]/20 to-transparent pointer-events-none" 
        />
      <div className="relative z-10">
        <TrendingUp size={64} className="text-[#B8860B] mx-auto mb-10" />
        <span className="text-[10px] font-black uppercase tracking-[0.6em] text-[#B8860B] block mb-6">New Frontier</span>
        <h2 className="text-5xl md:text-8xl font-serif tracking-tighter mb-10 leading-[0.9]">Badjatya Investments <br/> & Consultancy</h2>
        <p className="max-w-2xl mx-auto text-xl md:text-2xl opacity-60 mb-16 font-serif italic font-light leading-relaxed">
          The next chapter in our seven-decade journey. A dedicated boutique firm for institutional asset management and strategic commodity consultancy.
        </p>
        <div className="inline-flex flex-col items-center gap-4">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Announcement Coming Soon</span>
            <div className="w-12 h-[1px] bg-[#B8860B]/40" />
        </div>
      </div>
    </div>
  </motion.section>
);

const ContactView = () => (
  <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-44 px-10 max-w-7xl mx-auto pb-32">
    <div className="grid lg:grid-cols-5 gap-16 lg:gap-0">
      <div className="lg:col-span-2 pr-12">
        <span className="text-[10px] font-black uppercase tracking-[0.6em] text-[#B8860B] mb-8 block">Inquiries</span>
        <h2 className="text-7xl md:text-8xl font-serif tracking-tighter text-[#3E2723] mb-12 leading-none">Let's <br/><span className="italic font-light opacity-30">begin.</span></h2>
        <div className="space-y-16">
          <motion.div whileHover={{ x: 10 }} className="cursor-pointer group">
            <p className="text-[9px] font-black uppercase tracking-[0.5em] text-[#3E2723]/30 mb-4 group-hover:text-[#B8860B] transition-colors">Direct Line</p>
            <p className="text-4xl font-serif text-[#3E2723] group-hover:underline decoration-[#B8860B]/20">+91 {CONTACT_NUMBER}</p>
          </motion.div>
          <div className="flex gap-12">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.5em] text-[#3E2723]/30 mb-4">Location</p>
              <p className="text-xl font-serif italic">Indore, India</p>
            </div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.5em] text-[#3E2723]/30 mb-4">Response Time</p>
              <p className="text-xl font-serif italic">Within 24 Hours</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="lg:col-span-3">
        <div className="bg-white/40 backdrop-blur-xl rounded-[60px] p-12 lg:p-20 shadow-[0_32px_64px_-16px_rgba(62,39,35,0.08)] border border-white/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#B8860B]/5 blur-[80px] -mr-32 -mt-32 rounded-full" />
          <form className="space-y-12 relative z-10" onSubmit={e => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-12">
                <div className="group border-b border-[#3E2723]/10 pb-4 focus-within:border-[#B8860B] transition-colors">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-[#3E2723]/40 block mb-2">Name</label>
                    <input type="text" className="w-full bg-transparent outline-none text-xl font-serif placeholder-[#3E2723]/10" placeholder="Identity..." />
                </div>
                <div className="group border-b border-[#3E2723]/10 pb-4 focus-within:border-[#B8860B] transition-colors">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-[#3E2723]/40 block mb-2">Email</label>
                    <input type="email" className="w-full bg-transparent outline-none text-xl font-serif placeholder-[#3E2723]/10" placeholder="Correspondence..." />
                </div>
            </div>
            <div className="group border-b border-[#3E2723]/10 pb-6 focus-within:border-[#B8860B] transition-colors">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-[#3E2723]/40 block mb-4">Message</label>
                <textarea rows={1} className="w-full bg-transparent outline-none text-xl font-serif placeholder-[#3E2723]/10 resize-none" placeholder="How may we assist you?" />
            </div>
            <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full group bg-[#3E2723] text-white py-8 rounded-[30px] flex items-center justify-center gap-4 text-[11px] font-black uppercase tracking-[0.5em] shadow-xl hover:bg-[#B8860B] transition-all duration-500 overflow-hidden relative"
            >
                <span className="relative z-10 flex items-center gap-4">Initialize Conversation <Send size={16} /></span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </motion.button>
          </form>
        </div>
      </div>
    </div>
  </motion.section>
);

// --- App Shell ---

export default function App() {
  const [currentPage, setPage] = useState<Page>('home');
  const [loading, setLoading] = useState(true);
  const { mouseX, mouseY } = useMousePosition();
  
  const logoX = useMotionValue(0);
  const logoY = useMotionValue(0);
  const logoSpringX = useSpring(logoX, { damping: 20, stiffness: 150 });
  const logoSpringY = useSpring(logoY, { damping: 20, stiffness: 150 });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const handleLogoMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    logoX.set((e.clientX - (rect.left + rect.width / 2)) * 0.3);
    logoY.set((e.clientY - (rect.top + rect.height / 2)) * 0.3);
  };

  return (
    <div className="min-h-screen bg-[#FCF8F4] selection:bg-[#B8860B] selection:text-white text-[#3E2723] overflow-x-hidden antialiased">
      <CustomCursor mouseX={mouseX} mouseY={mouseY} />
      <BackgroundLayers />
      
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[#3E2723] flex flex-col justify-center items-center text-[#FCF8F4]"
          >
            <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-4xl font-serif italic tracking-tighter"
            >
                Badjatya's
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed top-0 w-full z-[100] px-6 md:px-12 py-8 flex justify-between items-start">
        {/* NEW REFINED BRANDING: Micro-Type & Technical Minimalist */}
        <motion.button 
            onClick={() => setPage('home')} 
            onMouseMove={handleLogoMove}
            onMouseLeave={() => { logoX.set(0); logoY.set(0); }}
            style={{ x: logoSpringX, y: logoSpringY }}
            className="flex items-center gap-4 group relative mt-1"
        >
          <div className="relative w-6 h-6 flex items-center justify-center">
            {/* Technical Outer Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-2px] border border-dashed border-[#B8860B]/30 rounded-full"
            />
            <div className="absolute inset-0 border border-[#3E2723]/20 rounded-full" />
            <div className="absolute inset-[1.5px] bg-[#3E2723] rounded-full flex items-center justify-center overflow-hidden">
              <motion.div 
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[1px] bg-white/10"
              />
              <span className="relative z-10 text-white text-[8px] font-black tracking-widest font-mono">B</span>
            </div>
          </div>

          <div className="relative">
            {/* Minimalist Micro-Typography Style */}
            <motion.span 
              className="text-sm font-bold tracking-[0.4em] text-[#3E2723] block leading-none select-none uppercase"
              style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace' }}
            >
              Badjatya's
            </motion.span>
            
            {/* Fine-line Scanline Reveal */}
            <motion.div 
                className="absolute top-0 left-0 w-full h-[0.5px] bg-[#B8860B]/60 pointer-events-none"
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />

            {/* Precision Logic Line */}
            <div className="mt-1.5 flex items-center gap-2 w-full">
                <div className="h-[1px] bg-[#B8860B] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                <div className="w-1 h-1 rounded-full bg-[#B8860B] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </motion.button>

        <div className="flex gap-1 bg-white/40 backdrop-blur-md p-1 rounded-full border border-black/5 shadow-sm">
          {(['home', 'catalog', 'legacy', 'future', 'contact'] as Page[]).map(p => (
            <MagneticButton key={p} onClick={() => setPage(p)} active={currentPage === p}>{p}</MagneticButton>
          ))}
        </div>
      </nav>

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <HeroView key="home" />}
          {currentPage === 'catalog' && <CatalogView key="catalog" />}
          {currentPage === 'legacy' && <LegacyView key="legacy" />}
          {currentPage === 'future' && <FutureView key="future" />}
          {currentPage === 'contact' && <ContactView key="contact" />}
        </AnimatePresence>
      </main>

      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-10 right-10 w-16 h-16 bg-[#3E2723] text-white rounded-full flex items-center justify-center shadow-2xl z-50 hover:bg-[#B8860B] transition-all duration-500"
      >
        <MessageCircle size={28} />
      </motion.a>

      <footer className="py-24 px-10 border-t border-[#3E2723]/5 flex flex-col items-center gap-12 bg-white/20">
        <div className="text-center group cursor-default">
          <div className="flex items-center justify-center gap-2 mb-6">
             <div className="w-8 h-[1px] bg-[#3E2723]/10" />
             <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#3E2723]/40">© 2026 Badjatya's Premium Traders</span>
             <div className="w-8 h-[1px] bg-[#3E2723]/10" />
          </div>
          
          <div className="relative inline-block py-2">
            <motion.div 
                className="flex items-center gap-3"
                initial="initial"
                whileHover="animate"
            >
                <span className="text-[10px] font-serif italic text-[#3E2723]/50">Architected by</span>
                <div className="flex items-center gap-2">
                    <motion.span 
                        className="text-sm font-black tracking-[0.4em] text-[#3E2723] relative z-10"
                        animate={{ letterSpacing: ["0.4em", "0.6em", "0.4em"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        AZA DIGITAL SOLUTIONS
                    </motion.span>
                    <motion.div 
                        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-1.5 h-1.5 rounded-full bg-[#B8860B] shadow-[0_0_8px_rgba(184,134,11,0.5)]"
                    />
                </div>
            </motion.div>
            
            <motion.div 
                className="absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-[#B8860B] to-transparent w-full"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          
          <div className="mt-8 flex justify-center gap-6 opacity-20 group-hover:opacity-50 transition-opacity">
             <Cpu size={14} strokeWidth={1} />
             <div className="w-[1px] h-3 bg-[#3E2723]" />
             <span className="text-[8px] font-black uppercase tracking-widest">Systems Design 2.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
}