'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { useState } from 'react';

interface ContactSectionProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Kontakt',
    subtitle: 'Na kontaktoni për rezervime',
    form: {
      name: 'Emri',
      email: 'Email',
      phone: 'Telefon',
      message: 'Mesazhi',
      submit: 'Dërgo',
      success: 'Mesazhi u dërgua me sukses!',
      error: 'Ndodhi një gabim. Ju lutem provoni përsëri.'
    },
    info: {
      phone: 'Telefon',
      email: 'Email',
      location: 'Vendndodhja',
      hours: 'Orari'
    },
    details: {
      phone1: '+355 68 403 2373',
      phone2: '+355 69 211 4137',
      email: 'kartodrom.al@hotmail.com',
      address: 'Rruga Prushit, Vaqarr\n1km nga Kombinati, Tiranë',
      hours: 'Çdo ditë: 10:00 - 22:00'
    }
  },
  en: {
    title: 'Contact',
    subtitle: 'Get in touch for bookings',
    form: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message',
      submit: 'Send',
      success: 'Message sent successfully!',
      error: 'An error occurred. Please try again.'
    },
    info: {
      phone: 'Phone',
      email: 'Email',
      location: 'Location',
      hours: 'Hours'
    },
    details: {
      phone1: '+355 68 403 2373',
      phone2: '+355 69 211 4137',
      email: 'kartodrom.al@hotmail.com',
      address: 'Rruga Prushit, Vaqarr\n1km from Kombinati, Tirana',
      hours: 'Daily: 10:00 AM - 10:00 PM'
    }
  }
};

export function ContactClean({ lang }: ContactSectionProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.title}</h2>
          <p className="text-xl text-gray-300">{t.subtitle}</p>
          <div className="w-24 h-1 bg-racing-lime mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {/* Phone */}
              <div className="bg-white/5 backdrop-blur rounded-lg p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-racing-lime flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-white font-bold mb-2">{t.info.phone}</h3>
                    <a href={`tel:${t.details.phone1.replace(/\s/g, '')}`} className="text-gray-300 hover:text-racing-lime transition-colors block">
                      {t.details.phone1}
                    </a>
                    <a href={`tel:${t.details.phone2.replace(/\s/g, '')}`} className="text-gray-300 hover:text-racing-lime transition-colors block">
                      {t.details.phone2}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white/5 backdrop-blur rounded-lg p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-racing-lime flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-white font-bold mb-2">{t.info.email}</h3>
                    <a href={`mailto:${t.details.email}`} className="text-gray-300 hover:text-racing-lime transition-colors">
                      {t.details.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="bg-white/5 backdrop-blur rounded-lg p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-racing-lime flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-white font-bold mb-2">{t.info.location}</h3>
                    <p className="text-gray-300 whitespace-pre-line">{t.details.address}</p>
                    <a 
                      href="https://maps.google.com/?q=Kartodrom+Albania+Vaqarr" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-racing-lime hover:underline mt-2 inline-block"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white/5 backdrop-blur rounded-lg p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-racing-lime flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-white font-bold mb-2">{t.info.hours}</h3>
                    <p className="text-gray-300">{t.details.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.form.name}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-racing-lime focus:outline-none transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.form.email}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-racing-lime focus:outline-none transition-colors"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t.form.phone}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-racing-lime focus:outline-none transition-colors"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.form.message}
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-racing-lime focus:outline-none transition-colors resize-none"
                />
              </div>
              
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 bg-racing-lime text-black font-bold rounded-lg hover:bg-racing-lime/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <span className="animate-pulse">...</span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    {t.form.submit}
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="text-racing-lime text-center">{t.form.success}</p>
              )}
              {status === 'error' && (
                <p className="text-red-500 text-center">{t.form.error}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}