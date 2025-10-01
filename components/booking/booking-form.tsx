'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  Users, 
  Phone, 
  Mail, 
  User,
  Trophy,
  Zap,
  Star,
  Check,
  ChevronRight,
  Timer,
  Package
} from 'lucide-react';
import Link from 'next/link';

interface BookingFormProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'Rezervo Sesionin Tënd',
    subtitle: 'Zgjidhni paketën dhe kohën tuaj të preferuar',
    
    packages: {
      title: 'Zgjidhni Paketën',
      basic: {
        name: 'Bazike',
        duration: '10 minuta',
        price: '1,000 Lekë',
        features: ['1 Sesion 10 minutash', 'Kaskë falas', 'Instruktim bazik']
      },
      standard: {
        name: 'Standard',
        duration: '20 minuta',
        price: '1,800 Lekë',
        features: ['2 Sesione 10 minutash', 'Kaskë dhe doreza falas', 'Instruktim i plotë', 'Foto falas']
      },
      premium: {
        name: 'Premium',
        duration: '30 minuta',
        price: '2,500 Lekë',
        features: ['3 Sesione 10 minutash', 'Pajisje të plota falas', 'Instruktor personal', 'Video & Foto', 'Certifikatë'],
        popular: true
      },
      group: {
        name: 'Grup',
        duration: '60 minuta',
        price: '8,000 Lekë',
        features: ['Deri në 10 persona', 'Garë ekskluzive', 'Trofe dhe çmime', 'Foto & Video profesionale', 'Ushqime të lehta']
      }
    },
    
    form: {
      date: 'Data',
      time: 'Ora',
      participants: 'Numri i pjesëmarrësve',
      name: 'Emri i plotë',
      email: 'Email',
      phone: 'Telefon',
      notes: 'Shënime shtesë',
      notesPlaceholder: 'Kërkesa të veçanta ose informacion shtesë...'
    },
    
    timeSlots: [
      '10:00', '11:00', '12:00', '13:00', '14:00', 
      '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
    ],
    
    buttons: {
      continue: 'Vazhdo',
      back: 'Kthehu',
      confirm: 'Konfirmo Rezervimin',
      reset: 'Fillo Përsëri'
    },
    
    steps: {
      package: 'Paketa',
      datetime: 'Data & Ora',
      details: 'Detajet',
      confirm: 'Konfirmo'
    },
    
    confirmation: {
      title: 'Rezervimi u krye me sukses!',
      subtitle: 'Detajet e rezervimit tuaj',
      message: 'Ju do të merrni një email konfirmimi së shpejti.',
      bookingNumber: 'Numri i rezervimit',
      total: 'Totali'
    },
    
    errors: {
      required: 'Kjo fushë është e detyrueshme',
      invalidEmail: 'Email i pavlefshëm',
      invalidPhone: 'Numër telefoni i pavlefshëm',
      selectPackage: 'Ju lutemi zgjidhni një paketë',
      selectDate: 'Ju lutemi zgjidhni datën',
      selectTime: 'Ju lutemi zgjidhni orën'
    }
  },
  en: {
    title: 'Book Your Session',
    subtitle: 'Choose your preferred package and time',
    
    packages: {
      title: 'Select Package',
      basic: {
        name: 'Basic',
        duration: '10 minutes',
        price: '1,000 Lekë',
        features: ['1 Session 10 minutes', 'Free helmet', 'Basic instruction']
      },
      standard: {
        name: 'Standard',
        duration: '20 minutes',
        price: '1,800 Lekë',
        features: ['2 Sessions 10 minutes', 'Free helmet and gloves', 'Full instruction', 'Free photos']
      },
      premium: {
        name: 'Premium',
        duration: '30 minutes',
        price: '2,500 Lekë',
        features: ['3 Sessions 10 minutes', 'Full equipment free', 'Personal instructor', 'Video & Photos', 'Certificate'],
        popular: true
      },
      group: {
        name: 'Group',
        duration: '60 minutes',
        price: '8,000 Lekë',
        features: ['Up to 10 people', 'Exclusive race', 'Trophies and prizes', 'Professional photos & video', 'Light snacks']
      }
    },
    
    form: {
      date: 'Date',
      time: 'Time',
      participants: 'Number of participants',
      name: 'Full name',
      email: 'Email',
      phone: 'Phone',
      notes: 'Additional notes',
      notesPlaceholder: 'Special requests or additional information...'
    },
    
    timeSlots: [
      '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', 
      '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'
    ],
    
    buttons: {
      continue: 'Continue',
      back: 'Back',
      confirm: 'Confirm Booking',
      reset: 'Start Over'
    },
    
    steps: {
      package: 'Package',
      datetime: 'Date & Time',
      details: 'Details',
      confirm: 'Confirm'
    },
    
    confirmation: {
      title: 'Booking Successful!',
      subtitle: 'Your booking details',
      message: 'You will receive a confirmation email shortly.',
      bookingNumber: 'Booking number',
      total: 'Total'
    },
    
    errors: {
      required: 'This field is required',
      invalidEmail: 'Invalid email',
      invalidPhone: 'Invalid phone number',
      selectPackage: 'Please select a package',
      selectDate: 'Please select a date',
      selectTime: 'Please select a time'
    }
  }
};

export function BookingForm({ lang }: BookingFormProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [currentStep, setCurrentStep] = useState(1);
  const [isConfirmed, setIsConfirmed] = useState(false);
  
  const [formData, setFormData] = useState({
    package: '',
    date: '',
    time: '',
    participants: 1,
    name: '',
    email: '',
    phone: '',
    notes: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const packages = [
    { id: 'basic', ...t.packages.basic },
    { id: 'standard', ...t.packages.standard },
    { id: 'premium', ...t.packages.premium },
    { id: 'group', ...t.packages.group }
  ];

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1 && !formData.package) {
      newErrors.package = t.errors.selectPackage;
    }
    
    if (currentStep === 2) {
      if (!formData.date) newErrors.date = t.errors.selectDate;
      if (!formData.time) newErrors.time = t.errors.selectTime;
    }
    
    if (currentStep === 3) {
      if (!formData.name) newErrors.name = t.errors.required;
      if (!formData.email) newErrors.email = t.errors.required;
      if (!formData.phone) newErrors.phone = t.errors.required;
      
      // Email validation
      if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = t.errors.invalidEmail;
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleConfirm = () => {
    if (validateStep()) {
      setIsConfirmed(true);
      // Here you would normally send the booking data to your backend
      console.log('Booking confirmed:', formData);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setIsConfirmed(false);
    setFormData({
      package: '',
      date: '',
      time: '',
      participants: 1,
      name: '',
      email: '',
      phone: '',
      notes: ''
    });
    setErrors({});
  };

  const getPackagePrice = () => {
    const pkg = packages.find(p => p.id === formData.package);
    return pkg ? pkg.price : '0 Lekë';
  };

  const generateBookingNumber = () => {
    return `KA${Date.now().toString().slice(-8)}`;
  };

  if (isConfirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto px-4"
      >
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-racing-red/20">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-racing-red/20 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Check className="w-10 h-10 text-racing-red" />
            </motion.div>
            <h2 className="text-3xl font-bold text-racing-red mb-2">{t.confirmation.title}</h2>
            <p className="text-gray-300 mb-6">{t.confirmation.message}</p>
            
            <div className="bg-black/30 rounded-lg p-6 mb-6 text-left">
              <div className="grid gap-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">{t.confirmation.bookingNumber}:</span>
                  <span className="text-white font-mono">{generateBookingNumber()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">{t.packages.title}:</span>
                  <span className="text-white">{packages.find(p => p.id === formData.package)?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">{t.form.date}:</span>
                  <span className="text-white">{formData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">{t.form.time}:</span>
                  <span className="text-white">{formData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">{t.form.participants}:</span>
                  <span className="text-white">{formData.participants}</span>
                </div>
                <div className="border-t border-gray-700 pt-4 flex justify-between">
                  <span className="text-gray-400 font-bold">{t.confirmation.total}:</span>
                  <span className="text-racing-red font-bold text-xl">{getPackagePrice()}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={handleReset}
                className="flex-1 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors"
              >
                {t.buttons.reset}
              </button>
              <Link href={`/${lang}`} className="flex-1">
                <button className="w-full bg-racing-red text-white font-bold py-3 px-6 rounded-lg hover:bg-racing-crimson transition-colors">
                  {lang === 'sq' ? 'Kthehu në Faqen Kryesore' : 'Back to Home'}
                </button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-4"
    >
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-racing-red/20">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-racing-red mb-2">
            {t.title}
          </h1>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3, 4].map(step => (
            <div key={step} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                step <= currentStep ? 'bg-racing-red text-white' : 'bg-gray-700 text-gray-400'
              } font-bold transition-colors`}>
                {step < currentStep ? <Check className="w-5 h-5" /> : step}
              </div>
              {step < 4 && (
                <div className={`flex-1 h-1 mx-2 ${
                  step < currentStep ? 'bg-racing-red' : 'bg-gray-700'
                } transition-colors`} />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Package Selection */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-bold text-white mb-6">{t.packages.title}</h2>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {packages.map(pkg => (
                  <motion.div
                    key={pkg.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFormData({ ...formData, package: pkg.id })}
                    className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.package === pkg.id
                        ? 'border-racing-red bg-racing-red/10'
                        : 'border-gray-700 bg-black/30 hover:border-gray-600'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-racing-red text-white px-3 py-1 rounded-full text-xs font-bold">
                          POPULAR
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white">{pkg.name}</h3>
                        <p className="text-gray-400 text-sm">{pkg.duration}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-racing-red">{pkg.price}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                          <Check className="w-4 h-4 text-racing-red flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
              {errors.package && <p className="text-red-500 text-sm mb-4">{errors.package}</p>}
            </motion.div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-bold text-white mb-6">{t.steps.datetime}</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2">{t.form.date}</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 bg-black/50 border ${
                      errors.date ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                  />
                  {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">{t.form.time}</label>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                    {t.timeSlots.map(slot => (
                      <button
                        key={slot}
                        onClick={() => setFormData({ ...formData, time: slot })}
                        className={`px-4 py-3 rounded-lg font-medium transition-all ${
                          formData.time === slot
                            ? 'bg-racing-red text-white'
                            : 'bg-black/50 text-gray-300 border border-gray-700 hover:border-racing-red'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">{t.form.participants}</label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setFormData({ ...formData, participants: Math.max(1, formData.participants - 1) })}
                      className="w-12 h-12 rounded-lg bg-black/50 border border-gray-700 text-white hover:border-racing-red transition-colors"
                    >
                      -
                    </button>
                    <span className="text-2xl font-bold text-white w-12 text-center">{formData.participants}</span>
                    <button
                      onClick={() => setFormData({ ...formData, participants: Math.min(10, formData.participants + 1) })}
                      className="w-12 h-12 rounded-lg bg-black/50 border border-gray-700 text-white hover:border-racing-red transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Personal Details */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-bold text-white mb-6">{t.steps.details}</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-300 mb-2">{t.form.name}</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 bg-black/50 border ${
                      errors.name ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">{t.form.email}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full px-4 py-3 bg-black/50 border ${
                      errors.email ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">{t.form.phone}</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full px-4 py-3 bg-black/50 border ${
                      errors.phone ? 'border-red-500' : 'border-gray-700'
                    } rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">{t.form.notes}</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                    placeholder={t.form.notesPlaceholder}
                    className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-xl font-bold text-white mb-6">{t.steps.confirm}</h2>
              <div className="bg-black/30 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-bold text-racing-red mb-4">{t.confirmation.subtitle}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t.packages.title}:</span>
                    <span className="text-white">{packages.find(p => p.id === formData.package)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t.form.date}:</span>
                    <span className="text-white">{formData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t.form.time}:</span>
                    <span className="text-white">{formData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t.form.participants}:</span>
                    <span className="text-white">{formData.participants}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t.form.name}:</span>
                    <span className="text-white">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t.form.email}:</span>
                    <span className="text-white">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">{t.form.phone}:</span>
                    <span className="text-white">{formData.phone}</span>
                  </div>
                  {formData.notes && (
                    <div className="pt-3 border-t border-gray-700">
                      <span className="text-gray-400 block mb-1">{t.form.notes}:</span>
                      <span className="text-white text-sm">{formData.notes}</span>
                    </div>
                  )}
                  <div className="pt-3 border-t border-gray-700 flex justify-between">
                    <span className="text-gray-400 font-bold">{t.confirmation.total}:</span>
                    <span className="text-racing-red font-bold text-xl">{getPackagePrice()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8">
          {currentStep > 1 && (
            <button
              onClick={handleBack}
              className="flex-1 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors"
            >
              {t.buttons.back}
            </button>
          )}
          {currentStep < 4 ? (
            <button
              onClick={handleNext}
              className="flex-1 bg-racing-red text-white font-bold py-3 px-6 rounded-lg hover:bg-racing-crimson transition-colors flex items-center justify-center gap-2"
            >
              {t.buttons.continue}
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleConfirm}
              className="flex-1 bg-racing-red text-white font-bold py-3 px-6 rounded-lg hover:bg-racing-crimson transition-colors flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              {t.buttons.confirm}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}