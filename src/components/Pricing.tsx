import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

const tiers = [
  {
    name: 'Startup MVP',
    description: 'Perfect launchpad for small local businesses needing an impactful digital presence.',
    features: ['Single Page React SPA', 'Premium Animations', 'WhatsApp Lead Integration', 'Mobile-First Responsive', '3 Months Tech Support'],
    popular: false
  },
  {
    name: 'Business Pro',
    description: 'The proven growth engine for established shops and service providers.',
    features: ['Multi-page Architecture', 'Custom Admin Dashboard', 'CMS Data Integration', 'Advanced Local SEO', 'Graphics by FM Graphics', '12 Months Tech Support'],
    popular: true
  },
  {
    name: 'Enterprise Tech',
    description: 'Scale your vision into a global tech powerhouse with unmatched custom solutions.',
    features: ['Full-stack Custom Apps', 'AI & Automation (Gemini)', 'High-volume Database', 'Dedicated Account Manager', 'Priority Cloud Hosting', 'Bank-grade Security'],
    popular: false
  }
];

export default function Pricing() {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', requirement: '' });

  const handleOpenModal = (pkgName: string) => {
    setSelectedPackage(pkgName);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappNumber = "9921226321";
    const text = `Hi Prince InfoTech!\n\nI am interested in the *${selectedPackage} Package*.\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Requirement:* ${formData.requirement}\n\nPlease contact me regarding this package.`;
    window.open(`https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
    setIsModalOpen(false);
    setFormData({ name: '', phone: '', email: '', requirement: '' });
  };

  return (
    <section id="pricing" className="py-32 px-6 relative z-10 border-y border-white/5">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cobalt font-bold tracking-widest uppercase text-sm mb-4 flex items-center justify-center gap-2"
          >
             {t('Transparent Pricing')}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold max-w-2xl mx-auto"
          >
            {t('Invest in design that')} <span className="text-chalk/40 italic">{t('drives revenue.')}</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "glass rounded-[2rem] p-8 flex flex-col relative transition-all duration-300 h-full",
                tier.popular ? "border-cobalt/50 scale-100 md:scale-105 z-10 bg-gradient-to-b from-cobalt/10 to-transparent shadow-2xl shadow-cobalt/20 py-12" : "border-white/10 hover:border-white/20"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cobalt text-white text-xs font-bold uppercase tracking-widest px-6 py-2 rounded-full shadow-lg">
                  {t('Most Recommended')}
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white/90 mb-4">{t(tier.name)}</h3>
                <p className="text-chalk/60 text-sm leading-relaxed min-h-[50px] mb-4">
                  {t(tier.name + '_desc') || tier.description}
                </p>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                <div className="h-px bg-white/10 w-full mb-6"></div>
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className={cn("shrink-0 mt-0.5", tier.popular ? "text-cobalt" : "text-white/40")} />
                    <span className="text-sm font-medium text-chalk/80">{t(feature)}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => handleOpenModal(tier.name)}
                className={cn(
                  "w-full py-4 mt-auto rounded-xl font-bold flex items-center justify-center gap-2 transition-all group",
                  tier.popular 
                    ? "bg-white text-black hover:bg-chalk shadow-xl" 
                    : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                )}
              >
                {t('Contact for Package')}
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-obsidian border border-white/10 p-6 md:p-8 rounded-2xl w-full max-w-md relative"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-chalk/50 hover:text-chalk transition-colors"
              >
                <X size={24} />
              </button>

              <h3 className="text-2xl font-bold text-chalk mb-2">{t('Request Package')}</h3>
              <p className="text-chalk/60 mb-6 text-sm">
                {t('You selected:')} <span className="text-cobalt font-bold">{t(selectedPackage)}</span>
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-sm font-medium text-chalk/70 mb-1">{t('Full Name')} *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-chalk/5 border border-chalk/10 rounded-lg px-4 py-3 text-chalk focus:outline-none focus:border-cobalt/50 transition-colors"
                    placeholder={t('Enter your name')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-chalk/70 mb-1">{t('Phone Number *')}</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-chalk/5 border border-chalk/10 rounded-lg px-4 py-3 text-chalk focus:outline-none focus:border-cobalt/50 transition-colors"
                    placeholder={t('Your WhatsApp number')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-chalk/70 mb-1">{t('Email Address')}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-chalk/5 border border-chalk/10 rounded-lg px-4 py-3 text-chalk focus:outline-none focus:border-cobalt/50 transition-colors"
                    placeholder={t('Optional')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-chalk/70 mb-1">{t('Specific Requirements')}</label>
                  <textarea
                    rows={3}
                    value={formData.requirement}
                    onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                    className="w-full bg-chalk/5 border border-chalk/10 rounded-lg px-4 py-3 text-chalk focus:outline-none focus:border-cobalt/50 transition-colors resize-none"
                    placeholder={t('Any message for us? (Optional)')}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-cobalt hover:bg-cobalt/90 text-chalk font-bold py-3 px-4 rounded-lg transition-colors mt-2"
                >
                  {t('Send via WhatsApp')}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
