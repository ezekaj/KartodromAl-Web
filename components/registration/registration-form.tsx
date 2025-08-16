'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Calendar, 
  CreditCard, 
  Home, 
  Phone, 
  AlertTriangle,
  FileText,
  Download,
  Check,
  X
} from 'lucide-react';

interface RegistrationFormProps {
  lang: string;
}

const translations = {
  sq: {
    title: 'DEKLARATË SHKARKIMI NGA PËRGJEGJËSIA',
    subtitle: 'Për aktivitetin e kartingut',
    personalInfo: 'Informacioni Personal',
    fullName: 'Emri dhe Mbiemri',
    dateOfBirth: 'Data e Lindjes',
    idNumber: 'Numri i Dokumentit të Identifikimit',
    address: 'Adresa e vendbanimit',
    phoneNumber: 'Numri i Telefonit',
    
    // Waiver sections
    riskAcceptance: 'PRANIMI I RREZIKUT',
    riskAcceptanceText: 'E kuptoj dhe pranoj që kartingu është një aktivitet që përfshin rreziqe të mundshme, përfshirë por pa u kufizuar në lëndime fizike, dëmtime të pajisjeve ose incidente të tjera të paparashikuara.',
    
    liabilityRelease: 'SHKARKIMI NGA PËRGJEGJËSIA',
    liabilityReleaseText: 'Me këtë dokument, unë liroj dhe heq çdo të drejtë për të ngritur padi kundër KARTODROM AL, drejtuesve, punonjësve dhe bashkëpunëtorëve të saj për çdo dëmtim ose humbje që mund të ndodhë gjatë aktivitetit, përveç rasteve të shkaktuara nga pakujdesia e rëndë apo veprime të qëllimshme.',
    
    rulesAndSafety: 'RREGULLAT DHE SIGURIA',
    rulesAndSafetyText: 'Pranoj që do të ndjek të gjitha rregullat e sigurisë të përcaktuara nga organizatori dhe do të ndjek udhëzimet e personelit përgjegjës. Në rast të mosrespektimit të rregullave, e kuptoj që mund të më ndalohet pjesëmarrja në aktivitet.',
    
    mediaUsage: 'PËRDORIMI I IMAZHEVE DHE TË DHËNAVE',
    mediaUsageText: 'Lejoj KARTODROM AL të përdorë foto dhe video të marra gjatë aktivitetit për qëllime promocionale, nëse nuk shpreh kundërshtim të qartë me shkrim.',
    
    signature: 'NËNSHKRIMI',
    signatureText: 'Duke nënshkruar këtë dokument, deklaroj se e kam lexuar, kuptuar dhe pranuar kushtet e mësipërme në mënyrë të plotë dhe të vullnetshme.',
    
    parentConsent: 'Nëse pjesëmarrësi është nën 18 vjeç, kërkohet edhe nënshkrimi i prindit ose kujdestarit ligjor.',
    parentName: 'Emri i Prindit/Kujdestarit',
    
    agreeTerms: 'Pranoj të gjitha kushtet e mësipërme',
    downloadPdf: 'Shkarko PDF',
    submit: 'Dërgo Formularin',
    clear: 'Pastro',
    
    errors: {
      required: 'Kjo fushë është e detyrueshme',
      invalidEmail: 'Email i pavlefshëm',
      invalidPhone: 'Numër telefoni i pavlefshëm',
      mustAgree: 'Duhet të pranoni kushtet',
      underAge: 'Kërkohet miratimi i prindit për pjesëmarrës nën 18 vjeç'
    },
    
    success: 'Regjistrimi u krye me sukses!',
    successMessage: 'Faleminderit për regjistrimin. Ju lutemi ruani një kopje të këtij dokumenti.'
  },
  en: {
    title: 'LIABILITY WAIVER DECLARATION',
    subtitle: 'For karting activity',
    personalInfo: 'Personal Information',
    fullName: 'Full Name',
    dateOfBirth: 'Date of Birth',
    idNumber: 'ID Document Number',
    address: 'Home Address',
    phoneNumber: 'Phone Number',
    
    // Waiver sections
    riskAcceptance: 'RISK ACCEPTANCE',
    riskAcceptanceText: 'I understand and accept that karting is an activity that involves possible risks, including but not limited to physical injuries, equipment damage, or other unforeseen incidents.',
    
    liabilityRelease: 'LIABILITY RELEASE',
    liabilityReleaseText: 'With this document, I release and waive any right to file a lawsuit against KARTODROM AL, its directors, employees, and collaborators for any damage or loss that may occur during the activity, except in cases caused by gross negligence or intentional actions.',
    
    rulesAndSafety: 'RULES AND SAFETY',
    rulesAndSafetyText: 'I agree to follow all safety rules set by the organizer and follow the instructions of the responsible staff. In case of non-compliance with the rules, I understand that I may be prohibited from participating in the activity.',
    
    mediaUsage: 'USE OF IMAGES AND DATA',
    mediaUsageText: 'I allow KARTODROM AL to use photos and videos taken during the activity for promotional purposes, unless I express clear objection in writing.',
    
    signature: 'SIGNATURE',
    signatureText: 'By signing this document, I declare that I have read, understood and accepted the above conditions fully and voluntarily.',
    
    parentConsent: 'If the participant is under 18 years old, the signature of a parent or legal guardian is also required.',
    parentName: 'Parent/Guardian Name',
    
    agreeTerms: 'I agree to all the above terms',
    downloadPdf: 'Download PDF',
    submit: 'Submit Form',
    clear: 'Clear',
    
    errors: {
      required: 'This field is required',
      invalidEmail: 'Invalid email',
      invalidPhone: 'Invalid phone number',
      mustAgree: 'You must agree to the terms',
      underAge: 'Parent approval required for participants under 18'
    },
    
    success: 'Registration successful!',
    successMessage: 'Thank you for registering. Please keep a copy of this document.'
  }
};

export function RegistrationForm({ lang }: RegistrationFormProps) {
  const t = translations[lang as keyof typeof translations] || translations.en;
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    idNumber: '',
    address: '',
    phoneNumber: '',
    agreeToTerms: false,
    parentName: '',
    signatureData: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isUnderAge, setIsUnderAge] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const fieldValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: fieldValue
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Check age if date of birth changes
    if (name === 'dateOfBirth') {
      const birthDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      setIsUnderAge(age < 18);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName) newErrors.fullName = t.errors.required;
    if (!formData.dateOfBirth) newErrors.dateOfBirth = t.errors.required;
    if (!formData.idNumber) newErrors.idNumber = t.errors.required;
    if (!formData.address) newErrors.address = t.errors.required;
    if (!formData.phoneNumber) newErrors.phoneNumber = t.errors.required;
    if (!formData.agreeToTerms) newErrors.agreeToTerms = t.errors.mustAgree;
    
    if (isUnderAge && !formData.parentName) {
      newErrors.parentName = t.errors.underAge;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitted(true);
      // Here you would normally send the data to your backend
      console.log('Form submitted:', formData);
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#DC2626';
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const downloadPDF = () => {
    // This would generate a PDF with the form data
    // For now, we'll just create a simple text file
    const content = `
${t.title}
${t.subtitle}

${t.fullName}: ${formData.fullName}
${t.dateOfBirth}: ${formData.dateOfBirth}
${t.idNumber}: ${formData.idNumber}
${t.address}: ${formData.address}
${t.phoneNumber}: ${formData.phoneNumber}

1. ${t.riskAcceptance}
${t.riskAcceptanceText}

2. ${t.liabilityRelease}
${t.liabilityReleaseText}

3. ${t.rulesAndSafety}
${t.rulesAndSafetyText}

4. ${t.mediaUsage}
${t.mediaUsageText}

${isUnderAge ? `${t.parentName}: ${formData.parentName}` : ''}

Date: ${new Date().toLocaleDateString()}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kartodrom-waiver-${formData.fullName.replace(/\s+/g, '-')}.txt`;
    a.click();
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto px-4"
      >
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-racing-red/20">
          <div className="text-center">
            <div className="w-20 h-20 bg-racing-red/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-10 h-10 text-racing-red" />
            </div>
            <h2 className="text-3xl font-bold text-racing-red mb-2">{t.success}</h2>
            <p className="text-gray-300 mb-6">{t.successMessage}</p>
            <button
              onClick={downloadPDF}
              className="bg-racing-red text-white font-bold py-3 px-6 rounded-lg hover:bg-racing-crimson transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              {t.downloadPdf}
            </button>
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

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information Section */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-racing-red" />
              {t.personalInfo}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2">{t.fullName} *</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 bg-black/50 border ${errors.fullName ? 'border-red-500' : 'border-gray-700'} rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">{t.dateOfBirth} *</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 bg-black/50 border ${errors.dateOfBirth ? 'border-red-500' : 'border-gray-700'} rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                />
                {errors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{errors.dateOfBirth}</p>}
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">{t.idNumber} *</label>
                <input
                  type="text"
                  name="idNumber"
                  value={formData.idNumber}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 bg-black/50 border ${errors.idNumber ? 'border-red-500' : 'border-gray-700'} rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                />
                {errors.idNumber && <p className="text-red-500 text-sm mt-1">{errors.idNumber}</p>}
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">{t.phoneNumber} *</label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 bg-black/50 border ${errors.phoneNumber ? 'border-red-500' : 'border-gray-700'} rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                />
                {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
              </div>
            </div>
            
            <div className="mt-4">
              <label className="block text-gray-300 mb-2">{t.address} *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows={2}
                className={`w-full px-4 py-2 bg-black/50 border ${errors.address ? 'border-red-500' : 'border-gray-700'} rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
              />
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>
          </div>

          {/* Waiver Sections */}
          <div className="space-y-6">
            {/* Risk Acceptance */}
            <div className="bg-black/30 p-4 rounded-lg border border-gray-700">
              <h3 className="text-lg font-bold text-racing-red mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                1. {t.riskAcceptance}
              </h3>
              <p className="text-gray-300 text-sm">{t.riskAcceptanceText}</p>
            </div>

            {/* Liability Release */}
            <div className="bg-black/30 p-4 rounded-lg border border-gray-700">
              <h3 className="text-lg font-bold text-racing-red mb-2 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                2. {t.liabilityRelease}
              </h3>
              <p className="text-gray-300 text-sm">{t.liabilityReleaseText}</p>
            </div>

            {/* Rules and Safety */}
            <div className="bg-black/30 p-4 rounded-lg border border-gray-700">
              <h3 className="text-lg font-bold text-racing-red mb-2">
                3. {t.rulesAndSafety}
              </h3>
              <p className="text-gray-300 text-sm">{t.rulesAndSafetyText}</p>
            </div>

            {/* Media Usage */}
            <div className="bg-black/30 p-4 rounded-lg border border-gray-700">
              <h3 className="text-lg font-bold text-racing-red mb-2">
                4. {t.mediaUsage}
              </h3>
              <p className="text-gray-300 text-sm">{t.mediaUsageText}</p>
            </div>
          </div>

          {/* Parent Consent (if under 18) */}
          {isUnderAge && (
            <div className="bg-yellow-500/10 border border-yellow-500/50 p-4 rounded-lg">
              <p className="text-yellow-500 mb-3">{t.parentConsent}</p>
              <div>
                <label className="block text-gray-300 mb-2">{t.parentName} *</label>
                <input
                  type="text"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 bg-black/50 border ${errors.parentName ? 'border-red-500' : 'border-gray-700'} rounded-lg text-white focus:border-racing-red focus:outline-none transition-colors`}
                />
                {errors.parentName && <p className="text-red-500 text-sm mt-1">{errors.parentName}</p>}
              </div>
            </div>
          )}

          {/* Signature Section */}
          <div>
            <h3 className="text-lg font-bold text-racing-red mb-2">{t.signature}</h3>
            <p className="text-gray-300 text-sm mb-4">{t.signatureText}</p>
            
            <div className="bg-black/50 border border-gray-700 rounded-lg p-2">
              <canvas
                ref={canvasRef}
                width={400}
                height={150}
                className="w-full h-32 cursor-crosshair"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
              <button
                type="button"
                onClick={clearSignature}
                className="mt-2 text-sm text-gray-400 hover:text-racing-red transition-colors"
              >
                {t.clear}
              </button>
            </div>
          </div>

          {/* Agreement Checkbox */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleInputChange}
              className="mt-1"
            />
            <label className="text-gray-300">
              {t.agreeTerms} *
            </label>
          </div>
          {errors.agreeToTerms && <p className="text-red-500 text-sm">{errors.agreeToTerms}</p>}

          {/* Submit Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="flex-1 bg-racing-red text-white font-bold py-3 px-6 rounded-lg hover:bg-racing-crimson transition-colors"
            >
              {t.submit}
            </button>
            <button
              type="button"
              onClick={downloadPDF}
              className="flex-1 bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              {t.downloadPdf}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}