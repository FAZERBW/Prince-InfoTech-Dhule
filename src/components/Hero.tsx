import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden">
      {/* Professional subtle grid / grid pattern instead of orbs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0" />

      <div className="max-w-6xl mx-auto px-6 text-center z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full glass mb-10 border border-white/10 bg-white/5 backdrop-blur-md shadow-xl transition-all hover:bg-white/10 mx-auto"
        >
          <div className="w-3 h-3 rounded-full bg-cobalt animate-pulse" />
          <span className="text-sm md:text-lg font-bold tracking-widest text-white uppercase drop-shadow-md">
            {t('Prince InfoTech Dhule')}
          </span>
          <ChevronRight size={18} className="text-white/50" />
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.1 }
            }
          }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 leading-[1.05] tracking-tight max-w-5xl mx-auto"
        >
          {t('hero_title').split(' ').map((word, i) => (
            <React.Fragment key={i}>
              <motion.span
                variants={{
                  hidden: { opacity: 0, y: 15, scale: 0.9 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] } 
                  }
                }}
                className={i >= 4 ? "text-gradient inline-block font-extrabold" : "inline-block text-chalk"}
              >
                {word}
              </motion.span>
              {' '}
            </React.Fragment>
          ))}
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.05, delayChildren: 0.5 }
            }
          }}
          className="text-lg md:text-xl text-chalk/60 max-w-2xl mx-auto mb-12 leading-relaxed font-light flex flex-wrap justify-center gap-x-1.5"
        >
          {t('hero_sub').split(' ').map((word, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { 
                  opacity: 1, 
                  scale: 1,
                  transition: { duration: 0.6, ease: [0.2, 0.65, 0.3, 0.9] } 
                }
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          ))}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.2, 0.65, 0.3, 0.9] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-3.5 bg-cobalt hover:bg-cobalt/90 text-white rounded-xl font-medium text-base flex items-center justify-center gap-2 transition-all shadow-lg active:scale-[0.98] group">
            {t('cta_start')}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="w-full sm:w-auto px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-chalk rounded-xl font-medium text-base transition-all active:scale-[0.98]">
            {t('Explore Services')}
          </button>
        </motion.div>

        {/* Stats / Trust Badges */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-20 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 border-t border-white/5 pt-12 max-w-4xl mx-auto"
        >
          {[
            { label: t('Founded by'), value: 'Fardeen Khan' },
            { label: t('Availability'), value: '24/7' },
            { label: t('City Served'), value: 'Dhule' },
            { label: t('Rating'), value: '5.0/5' },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-[10px] sm:text-xs text-chalk/40 uppercase tracking-widest font-semibold mb-2 group-hover:text-cobalt/80 transition-colors">{stat.label}</div>
              <div className="text-xl sm:text-2xl font-display font-medium text-chalk/90">{stat.value}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
