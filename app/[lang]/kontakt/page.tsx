'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import { NeonButton } from '@/components/ui/neon-button'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-racing-lime/10 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-center mb-6 neon-text"
          >
            Kontakto
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300 text-center max-w-2xl mx-auto"
          >
            Na kontaktoni për rezervime, informacione dhe çdo pyetje që mund të keni
          </motion.p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-8 neon-text">Informacione Kontakti</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-racing-lime/10 rounded-lg">
                    <MapPin className="w-6 h-6 text-racing-lime" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Adresa</h3>
                    <p className="text-gray-400">
                      Rruga Prushit, Vaqarr<br />
                      1km nga Kombinati<br />
                      Tiranë 1041, Shqipëri
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-racing-lime/10 rounded-lg">
                    <Phone className="w-6 h-6 text-racing-lime" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Telefon</h3>
                    <p className="text-gray-400">+355 69 211 4137</p>
                    <p className="text-gray-400">+355 68 403 2373</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-racing-lime/10 rounded-lg">
                    <Mail className="w-6 h-6 text-racing-lime" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <p className="text-gray-400">kartodrom.al@hotmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-racing-lime/10 rounded-lg">
                    <Clock className="w-6 h-6 text-racing-lime" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Orari</h3>
                    <div className="text-gray-400">
                      <p>E Hënë - E Premte: 14:00 - 22:00</p>
                      <p>E Shtunë - E Diel: 10:00 - 23:00</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 aspect-video bg-gray-900 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.123456789!2d19.8187!3d41.3275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE5JzM5LjAiTiAxOcKwNDknMDcuMiJF!5e0!3m2!1sen!2sal!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold mb-8 neon-text">Dërgo Mesazh</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Emri
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-racing-lime focus:outline-none focus:ring-2 focus:ring-racing-lime/20"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-racing-lime focus:outline-none focus:ring-2 focus:ring-racing-lime/20"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-racing-lime focus:outline-none focus:ring-2 focus:ring-racing-lime/20"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Mesazhi
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-racing-lime focus:outline-none focus:ring-2 focus:ring-racing-lime/20 resize-none"
                    required
                  />
                </div>

                <NeonButton type="submit" size="lg" className="w-full">
                  <Send className="w-5 h-5 mr-2" />
                  Dërgo Mesazhin
                </NeonButton>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}