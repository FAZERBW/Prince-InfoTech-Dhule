import React from 'react';
import { Instagram, Linkedin, Twitter, Github, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-24 pb-12 px-6 border-t border-white/10 relative overflow-hidden bg-black/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-16">
        
        <div className="md:col-span-5 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cobalt flex items-center justify-center shadow-lg shadow-cobalt/30 font-bold text-white text-xl">
              P
            </div>
            <span className="text-2xl font-display font-bold tracking-tight text-white">Prince InfoTech</span>
          </div>
          <p className="text-chalk/50 text-base leading-relaxed max-w-sm">
            {t('Building premium digital growth')}
          </p>
          <div className="flex items-center gap-4">
            {[
              { icon: <Instagram size={18} />, href: 'https://instagram.com/fmgr.aphics' },
              { icon: <Linkedin size={18} />, href: '#' },
              { icon: <Twitter size={18} />, href: '#' },
              { icon: <Github size={18} />, href: '#' },
            ].map((social, i) => (
              <a key={i} href={social.href} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-chalk/50 hover:bg-white/5 hover:text-white transition-all">
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-4 space-y-8">
          <h4 className="font-bold text-sm uppercase tracking-widest text-white/80">{t('Connect')}</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-4 text-sm text-chalk/50">
              <Phone size={18} className="shrink-0 text-cobalt" />
              <span>+91 9921226321 <br/> +91 8788273897</span>
            </li>
            <li className="flex items-center gap-4 text-sm text-chalk/50">
              <Mail size={18} className="shrink-0 text-cobalt" />
              <span>princeit.dh@gmail.com</span>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-8">
          <h4 className="font-bold text-sm uppercase tracking-widest text-white/80">{t('Platform')}</h4>
          <ul className="space-y-3 text-sm text-chalk/50">
            <li><a href="#services" className="hover:text-white transition-colors">{t('Digital Services')}</a></li>
            <li><a href="#pricing" className="hover:text-white transition-colors">{t('Pricing Models')}</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">{t('Contact Founder')}</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col xl:flex-row justify-between items-center gap-6">
        <p className="text-xs font-mono uppercase tracking-[0.15em] text-chalk/30 text-center xl:text-left">
          &copy; {currentYear} {t('PRINCE INFOTECH DHULE. ALL RIGHTS RESERVED.')}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-chalk/40 text-center">
          <span className="flex items-center gap-2">
            {t('DEVELOPED BY')} <span className="text-white font-bold">PRINCE INFOTECH &copy;</span>
          </span>
          <span className="hidden sm:inline text-white/10">/</span>
          <span className="flex items-center gap-2">
            {t('LEAD:')} <span className="text-white font-bold">PATHAN FARDEEN KHAN</span>
          </span>
          <span className="hidden sm:inline text-white/10">/</span>
          <span className="flex items-center gap-2">
            {t('DESIGN:')} <a href="https://instagram.com/fmgr.aphics" target="_blank" rel="noreferrer" className="text-cobalt font-bold hover:underline">FM GRAPHICS</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
