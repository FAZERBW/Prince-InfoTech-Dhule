import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe, Palette, ChevronDown, User } from 'lucide-react';
import { useLanguage, languages } from '../context/LanguageContext';
import { useTheme, Theme } from '../context/ThemeContext';
import { cn } from '../lib/utils';
import { ClientLoginModal, AddCustomerModal } from './ClientPortal';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isAddCustomerOpen, setIsAddCustomerOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-obsidian/80 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-10 h-10 rounded-xl bg-cobalt flex items-center justify-center font-bold text-chalk text-xl">
            P
          </div>
          <span className="text-xl font-display font-bold text-chalk hidden sm:block">
            Prince InfoTech
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-chalk/70 hover:text-white transition-colors"
            >
              {t(link.name)}
            </a>
          ))}
          
          <div className="h-4 w-px bg-white/20 mx-2" />

          {/* Theme Switcher */}
          <div className="relative group" onMouseEnter={() => setIsThemeOpen(true)} onMouseLeave={() => setIsThemeOpen(false)}>
            <button className="flex items-center gap-2 text-sm font-medium text-chalk/70 hover:text-chalk transition-colors py-2">
              <Palette size={18} />
              <ChevronDown size={14} className={cn("transition-transform duration-300", isThemeOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {isThemeOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-full right-0 mt-1 w-48 glass rounded-2xl p-2 shadow-2xl origin-top-right border border-white/10"
                >
                  {(['sapphire', 'graphite', 'crystal', 'sunset'] as Theme[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTheme(t)}
                      className={cn(
                        "w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm capitalize transition-all",
                        theme === t ? "text-cobalt bg-white/10 font-bold" : "text-chalk/70 hover:bg-white/5 hover:text-chalk"
                      )}
                    >
                      {t} Blue
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Language Switcher */}
          <div className="relative group" onMouseEnter={() => setIsLangOpen(true)} onMouseLeave={() => setIsLangOpen(false)}>
            <button className="flex items-center gap-2 text-sm font-medium text-chalk/70 hover:text-chalk transition-colors py-2">
              <Globe size={18} />
              <span className="uppercase">{language}</span>
              <ChevronDown size={14} className={cn("transition-transform duration-300", isLangOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {isLangOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-full right-0 mt-1 w-56 glass rounded-2xl p-2 shadow-2xl origin-top-right grid grid-cols-1 max-h-72 overflow-y-auto border border-white/10 custom-scrollbar"
                >
                  {languages.map((lang) => (
                    <motion.button
                      whileHover={{ x: 4 }}
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={cn(
                        "w-full text-left px-4 py-3 rounded-xl text-sm flex justify-between items-center transition-all",
                        language === lang.code ? "text-cobalt bg-white/10 font-bold shadow-sm" : "hover:bg-white/5 text-chalk/80 hover:text-chalk"
                      )}
                    >
                      <span>{lang.name}</span>
                      <span className="text-[10px] opacity-60 tracking-wider bg-black/20 px-2 py-0.5 rounded-full">{lang.nativeName}</span>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button 
            onClick={() => setIsClientModalOpen(true)}
            className="flex items-center gap-2 text-sm font-medium text-chalk hover:text-white transition-colors py-2 border border-white/20 px-4 rounded-full hover:bg-white/5"
          >
            <User size={16} /> Client Login
          </button>
          
          <button className="bg-cobalt hover:bg-cobalt/80 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-cobalt/20 active:scale-95">
            {t('Discuss Project')}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div 
          className="md:hidden flex items-center gap-2 text-chalk"
        >
          <button onClick={() => setIsClientModalOpen(true)} className="mr-2 p-1 hover:bg-white/10 rounded-full transition-colors"><User size={24} /></button>
          <button onClick={() => setIsOpen(!isOpen)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <ClientLoginModal isOpen={isClientModalOpen} onClose={() => setIsClientModalOpen(false)} />
      <AddCustomerModal isOpen={isAddCustomerOpen} onClose={() => setIsAddCustomerOpen(false)} />

      {/* Floating Developer Temporary Button */}
      <button 
        onClick={() => setIsAddCustomerOpen(true)}
        className="fixed bottom-4 left-4 z-50 opacity-20 hover:opacity-100 text-[10px] px-2 py-1 bg-red-900/80 border border-red-500/50 text-red-200 rounded shadow-2xl transition-all"
        title="Temporary Developer Tool - Add Client"
      >
        DEV: Add Client DB
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mt-4 rounded-3xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-chalk/70 hover:text-chalk"
                >
                  {t(link.name)}
                </a>
              ))}
              <div className="h-px w-full bg-white/10" />
              <div className="grid grid-cols-2 gap-4">
                 {/* Functional mobile controls */}
                 <div className="relative">
                   <select 
                     className="absolute inset-0 w-full h-full opacity-0 z-10" 
                     value={theme}
                     onChange={(e) => setTheme(e.target.value as Theme)}
                   >
                     {(['sapphire', 'graphite', 'crystal', 'sunset'] as Theme[]).map(t => (
                       <option key={t} value={t}>{t} Theme</option>
                     ))}
                   </select>
                   <button className="flex items-center justify-center gap-2 text-sm text-chalk bg-chalk/5 p-3 rounded-xl border border-chalk/10 w-full">
                     <Palette size={18} /> <span className="capitalize">{theme}</span>
                   </button>
                 </div>

                 <div className="relative">
                   <select 
                     className="absolute inset-0 w-full h-full opacity-0 z-10" 
                     value={language}
                     onChange={(e) => setLanguage(e.target.value as any)}
                   >
                     {languages.map(lang => (
                       <option key={lang.code} value={lang.code}>{lang.name}</option>
                     ))}
                   </select>
                   <button className="flex items-center justify-center gap-2 text-sm text-chalk bg-chalk/5 p-3 rounded-xl border border-chalk/10 w-full">
                     <Globe size={18} /> <span className="uppercase">{language}</span>
                   </button>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
