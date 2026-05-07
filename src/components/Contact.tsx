import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Send, Phone, MapPin, Mail, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  });

  const whatsappNumber = "8788273897";

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    const text = `Hi Fardeen Sir, I'm interested in starting a project with Prince InfoTech.\n\n*Name:* ${formData.name || 'Not provided'}\n*Project Type:* ${formData.projectType || 'Not specified'}\n*Message:* ${formData.message || 'I would like to know more.'}`;
    window.open(`https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert("Form submitted! We will get back to you soon. For an immediate response, please use WhatsApp.");
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Decorative gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cobalt/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-cobalt font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2"
            >
              <span className="w-8 h-px bg-cobalt"></span>
              {t('Connect With Us')}
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              {t("Let's Build Your")} <br/>
              <span className="text-gradient">{t('Digital Future.')}</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-chalk/60 text-lg mb-12 max-w-md"
            >
              {t('Ready to transform')}
            </motion.p>

            <div className="space-y-6">
              {[
                { icon: <Phone className="text-cobalt" />, label: 'Direct Call', value: '+91 9921226321 / +91 8788273897' },
                { icon: <Mail className="text-cobalt" />, label: 'Email', value: 'princeit.dh@gmail.com' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (i * 0.1) }}
                  className="flex items-center gap-6 p-4 glass rounded-2xl hover:bg-white/10 transition-colors"
                >
                  <div className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-chalk/40 uppercase tracking-widest font-bold mb-1">{t(item.label)}</div>
                    <div className="text-lg font-medium text-chalk">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[2.5rem] relative shadow-2xl shadow-black/50 border border-white/10"
          >
            <div className="absolute top-0 right-12 w-24 h-1 bg-gradient-to-r from-cobalt to-indigo-500 rounded-b-full"></div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-chalk/60 ml-1">{t('Full Name')}</label>
                  <input 
                    type="text" 
                    required
                    placeholder={t('Enter your name')}
                    className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cobalt focus:bg-white/5 transition-all text-chalk placeholder:text-chalk/20"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-chalk/60 ml-1">{t('Email Address')}</label>
                  <input 
                    type="email" 
                    required
                    placeholder={t('Enter your email')}
                    className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cobalt focus:bg-white/5 transition-all text-chalk placeholder:text-chalk/20"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-chalk/60 ml-1">{t('What do you need?')}</label>
                <select 
                  required
                  className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cobalt focus:bg-white/5 transition-all text-chalk appearance-none cursor-pointer"
                  value={formData.projectType}
                  onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                >
                  <option value="" disabled className="bg-obsidian">{t('Select an option')}</option>
                  <option value="Web Development" className="bg-obsidian">{t('Web Development')}</option>
                  <option value="Mobile App" className="bg-obsidian">{t('Mobile App Development')}</option>
                  <option value="AI Integration" className="bg-obsidian">{t('AI Solutions')}</option>
                  <option value="UI/UX Design" className="bg-obsidian">{t('UI/UX Design')}</option>
                  <option value="Other" className="bg-obsidian">{t('Other')}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-chalk/60 ml-1">{t('Project Details')}</label>
                <textarea 
                  required
                  rows={4}
                  placeholder={t('Project details placeholder')}
                  className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cobalt focus:bg-white/5 transition-all text-chalk placeholder:text-chalk/20 resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <div className="flex flex-col gap-4 pt-4">
                <button 
                  type="submit"
                  className="w-full glass hover:bg-white/10 text-chalk font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 group"
                >
                  {t('Submit Inquiry')}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <div className="relative py-2 flex items-center">
                  <div className="flex-grow border-t border-white/10"></div>
                  <span className="flex-shrink-0 mx-4 text-chalk/30 text-xs uppercase tracking-widest font-bold">{t('Or for faster response')}</span>
                  <div className="flex-grow border-t border-white/10"></div>
                </div>

                <button 
                  type="button"
                  onClick={handleWhatsApp}
                  className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-green-500/20 glass-morphism"
                >
                  <MessageSquare size={20} className="fill-current" />
                  {t('Chat on WhatsApp')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
