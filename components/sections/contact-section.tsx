'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

interface ContactSectionProps {
  lang?: string;
}

export function ContactSection({ lang = 'sq' }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    people: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const isAlbanian = lang === 'sq';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({
        name: '',
        phone: '',
        email: '',
        date: '',
        time: '',
        people: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      label: isAlbanian ? 'Telefon' : 'Phone',
      value: '+355 68 403 2373',
      href: 'tel:+355684032373',
      color: 'racing-lime'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'kartodrom.al@hotmail.com',
      href: 'mailto:kartodrom.al@hotmail.com',
      color: 'racing-cyan'
    },
    {
      icon: MapPin,
      label: isAlbanian ? 'Adresa' : 'Address',
      value: 'Vaqarr, 1km nga Kombinati, Tiranë',
      href: 'https://maps.google.com/?q=Kartodrom+Albania+Vaqarr',
      color: 'racing-orange'
    },
    {
      icon: Clock,
      label: isAlbanian ? 'Orari' : 'Hours',
      value: isAlbanian ? 'E hapur çdo ditë' : 'Open daily',
      color: 'gray-400'
    }
  ];

  return (
    <section className="py-20 bg-gray-900er">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-racing-lime/10 border border-racing-lime/20 mb-6">
            <span className="text-racing-lime font-medium text-sm">
              {isAlbanian ? 'Kontakt & Rezervim' : 'Contact & Booking'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            {isAlbanian 
              ? "Rezervo eksperiencën tënde"
              : "Book your experience"
            }
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            {isAlbanian 
              ? "Na kontakto për të rezervuar ose për informacione shtesë. Ekipi ynë është i gatshëm t'ju ndihmojë."
              : "Contact us to book or for additional information. Our team is ready to help you."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information & Map */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((contact, index) => (
                <div key={index} className="bg-gray-900/50 border border-racing-lime/20 rounded-lg p-6 hover:border-racing-lime/40 transition-all duration-200">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-${contact.color}/10 rounded-lg flex items-center justify-center`}>
                      <contact.icon className={`w-6 h-6 text-${contact.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-bold text-sm mb-1">{contact.label}</h3>
                      {contact.href ? (
                        <a
                          href={contact.href}
                          target={contact.href.startsWith('http') ? '_blank' : undefined}
                          rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className={`text-${contact.color} hover:text-white transition-colors`}
                        >
                          {contact.value}
                        </a>
                      ) : (
                        <span className="text-gray-300">{contact.value}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-900/50 border border-racing-lime/20 rounded-lg overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-gray-900er to-gray-900 relative">
                {/* Map placeholder with location pin */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-racing-lime/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-8 h-8 text-racing-lime" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Kartodrom Albania</h3>
                    <p className="text-gray-300 text-sm mb-4">Vaqarr, Tiranë</p>
                    <a
                      href="https://maps.google.com/?q=Kartodrom+Albania+Vaqarr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-racing-lime hover:bg-racing-cyan text-black font-bold py-2 px-4 rounded-lg transition-colors duration-200 text-sm"
                    >
                      {isAlbanian ? 'Shiko në hartë' : 'View on map'}
                    </a>
                  </div>
                </div>
                
                {/* Grid overlay for map feel */}
                <div className="absolute inset-0 opacity-10">
                  <div className="grid grid-cols-8 grid-rows-6 h-full">
                    {Array.from({ length: 48 }, (_, i) => (
                      <div key={i} className="border border-gray-600"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-gray-900/30 border border-racing-lime/20 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              {isAlbanian ? 'Rezervo Tani' : 'Book Now'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    {isAlbanian ? 'Emri' : 'Name'} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-900er border border-racing-lime/20 rounded-lg px-4 py-3 text-white focus:border-racing-lime focus:ring-1 focus:ring-racing-lime transition-colors"
                    placeholder={isAlbanian ? 'Emri juaj' : 'Your name'}
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    {isAlbanian ? 'Telefon' : 'Phone'} *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-900er border border-racing-lime/20 rounded-lg px-4 py-3 text-white focus:border-racing-lime focus:ring-1 focus:ring-racing-lime transition-colors"
                    placeholder="+355 69 123 4567"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-gray-900er border border-racing-lime/20 rounded-lg px-4 py-3 text-white focus:border-racing-lime focus:ring-1 focus:ring-racing-lime transition-colors"
                  placeholder="email@example.com"
                />
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    {isAlbanian ? 'Data' : 'Date'} *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-gray-900er border border-racing-lime/20 rounded-lg px-4 py-3 text-white focus:border-racing-lime focus:ring-1 focus:ring-racing-lime transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    {isAlbanian ? 'Ora' : 'Time'}
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full bg-gray-900er border border-racing-lime/20 rounded-lg px-4 py-3 text-white focus:border-racing-lime focus:ring-1 focus:ring-racing-lime transition-colors"
                  >
                    <option value="">{isAlbanian ? 'Zgjidhni orën' : 'Select time'}</option>
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="12:00">12:00</option>
                    <option value="13:00">13:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                    <option value="17:00">17:00</option>
                    <option value="18:00">18:00</option>
                  </select>
                </div>
              </div>

              {/* Number of People */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  {isAlbanian ? 'Numri i personave' : 'Number of people'} *
                </label>
                <select
                  name="people"
                  value={formData.people}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-gray-900er border border-racing-lime/20 rounded-lg px-4 py-3 text-white focus:border-racing-lime focus:ring-1 focus:ring-racing-lime transition-colors"
                >
                  <option value="">{isAlbanian ? 'Zgjidhni numrin' : 'Select number'}</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {isAlbanian ? 'person' : 'person'}
                      {i + 1 > 1 ? (isAlbanian ? 'a' : 's') : ''}
                      {i >= 4 && ` (10% ${isAlbanian ? 'zbritje' : 'discount'})`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  {isAlbanian ? 'Mesazh (opsional)' : 'Message (optional)'}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full bg-gray-900er border border-racing-lime/20 rounded-lg px-4 py-3 text-white focus:border-racing-lime focus:ring-1 focus:ring-racing-lime transition-colors resize-none"
                  placeholder={isAlbanian 
                    ? 'Kërkes speciale ose pyetje...'
                    : 'Special requests or questions...'}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-racing-lime hover:bg-racing-cyan disabled:bg-gray-600 text-black font-bold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
                    <span>{isAlbanian ? 'Duke dërguar...' : 'Sending...'}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>{isAlbanian ? 'DËRGO REZERVIMIN' : 'SEND BOOKING'}</span>
                  </>
                )}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="bg-green-900/50 border border-green-500/50 rounded-lg p-4">
                  <p className="text-green-400">
                    {isAlbanian 
                      ? 'Rezervimi u dërgua me sukses! Do ju kontaktojmë së shpejti.'
                      : 'Booking sent successfully! We will contact you soon.'}
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-900/50 border border-red-500/50 rounded-lg p-4">
                  <p className="text-red-400">
                    {isAlbanian 
                      ? 'Ndodhi një gabim. Ju lutem provoni përsëri ose na telefononi.'
                      : 'An error occurred. Please try again or call us.'}
                  </p>
                </div>
              )}

              {/* Alternative contact */}
              <div className="text-center pt-4 border-t border-racing-lime/20">
                <p className="text-gray-400 text-sm mb-3">
                  {isAlbanian 
                    ? 'Ose na kontaktoni direkt:'
                    : 'Or contact us directly:'}
                </p>
                <a
                  href="tel:+355684032373"
                  className="inline-flex items-center space-x-2 text-racing-lime hover:text-racing-cyan transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>+355 68 403 2373</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}