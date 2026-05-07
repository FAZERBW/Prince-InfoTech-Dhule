import React from 'react';
import { motion } from 'motion/react';
import { Code2, Smartphone, Blocks, Palette, Globe, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

const services = [
  {
    title: 'Web Engineering',
    desc: 'High-performance React & Next.js architectures built for massive scale and flawless UX.',
    icon: <Globe className="text-chalk" size={24} />,
    size: 'col-span-1 md:col-span-2 row-span-1',
    gradient: 'from-blue-600/20 to-transparent',
    borderColor: 'group-hover:border-blue-500/50'
  },
  {
    title: 'Mobile Applications',
    desc: 'Premium iOS & Android experiences crafted natively.',
    icon: <Smartphone className="text-chalk" size={24} />,
    size: 'col-span-1 row-span-1',
    gradient: 'from-purple-600/20 to-transparent',
    borderColor: 'group-hover:border-purple-500/50'
  },
  {
    title: 'AI Solutions',
    desc: 'Empowering businesses with custom LLM integrations and intelligent automation.',
    icon: <Cpu className="text-chalk" size={24} />,
    size: 'col-span-1 row-span-2',
    gradient: 'from-emerald-600/20 to-transparent',
    borderColor: 'group-hover:border-emerald-500/50'
  },
  {
    title: 'UI/UX Design',
    desc: 'Pixel-perfect, conversion-driven interfaces designed by FM Graphics.',
    icon: <Palette className="text-chalk" size={24} />,
    size: 'col-span-1 row-span-1',
    gradient: 'from-orange-600/20 to-transparent',
    borderColor: 'group-hover:border-orange-500/50'
  },
  {
    title: 'Backend Systems',
    desc: 'Robust Node.js & Firebase Realtime Database backends serving at millisecond latency.',
    icon: <Blocks className="text-chalk" size={24} />,
    size: 'col-span-1 md:col-span-2 row-span-1',
    gradient: 'from-slate-600/20 to-transparent',
    borderColor: 'group-hover:border-slate-500/50'
  },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-cobalt font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2"
            >
              <span className="w-8 h-px bg-cobalt"></span>
              {t('Our Expertise')}
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight"
            >
              {t('Enterprise-Grade')} <br className="hidden md:block" />
              <span className="text-chalk/50 text-3xl md:text-5xl font-medium">{t('Digital Solutions')}</span>
            </motion.h2>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-chalk/60 max-w-sm text-sm"
          >
            {t('services_sub')}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "group relative rounded-3xl overflow-hidden glass p-8 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 border border-chalk/5",
                service.size,
                service.borderColor
              )}
            >
              <div className={cn(
                "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                service.gradient
              )} />
              
              <div className="relative z-10 font-mono text-chalk/20 text-5xl font-bold self-end absolute top-6 right-6 select-none group-hover:text-chalk/10 transition-colors">
                0{i + 1}
              </div>

              <div className="relative z-10 mt-auto">
                <div className="w-14 h-14 rounded-2xl bg-chalk/5 border border-chalk/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 backdrop-blur-sm">
                  {service.icon}
                </div>
                <h3 className="text-2xl pt-2 font-bold mb-3 text-chalk tracking-tight">{t(service.title)}</h3>
                <p className="text-chalk/60 text-sm leading-relaxed max-w-[90%]">
                  {t(service.title + "_desc") || service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
