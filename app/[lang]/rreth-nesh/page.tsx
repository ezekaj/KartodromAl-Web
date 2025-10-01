'use client'

import { motion } from 'framer-motion'
import { Trophy, Users, Clock, Shield } from 'lucide-react'
import Image from 'next/image'

export default function AboutPage() {
  const stats = [
    { icon: Trophy, value: '10+', label: 'Vite Eksperiencë' },
    { icon: Users, value: '50K+', label: 'Klientë të Kënaqur' },
    { icon: Clock, value: '365', label: 'Ditë të Hapura' },
    { icon: Shield, value: '100%', label: 'Siguri e Garantuar' }
  ]

  const features = [
    {
      title: 'Pista Moderne',
      description: '800m pistë profesionale me kthesa teknike dhe drejtëza të shpejta'
    },
    {
      title: 'Karta të Shpejta',
      description: 'Karta 270cc për të rritur dhe 120cc për fëmijë'
    },
    {
      title: 'Siguri Maksimale',
      description: 'Pajisje sigurie të certifikuara dhe staf i trajnuar profesionalisht'
    },
    {
      title: 'Kronometrazh Dixhital',
      description: 'Sistem i avancuar për matjen e kohës dhe analizën e performancës'
    }
  ]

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
            Rreth Nesh
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300 text-center max-w-3xl mx-auto"
          >
            Kartodrom Albania - Destinacioni kryesor i garimit me karta në Shqipëri
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex p-4 bg-racing-lime/10 rounded-lg mb-4">
                  <stat.icon className="w-8 h-8 text-racing-lime" />
                </div>
                <h3 className="text-4xl font-bold mb-2 neon-text">{stat.value}</h3>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-4xl font-bold mb-6 neon-text">Historia Jonë</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Kartodrom Albania u themelua në vitin 2014 me një vizion të qartë: 
                  të sjellë emocionin e vërtetë të garimit në Shqipëri. Që nga dita e parë, 
                  ne kemi qenë të përkushtuar për të ofruar një përvojë garimesh të nivelit botëror.
                </p>
                <p>
                  Pista jonë 800 metër e gjatë është projektuar nga ekspertë ndërkombëtarë 
                  dhe ofron një kombinim perfekt të kthesave teknike dhe drejtëzave të shpejta 
                  që sfidon si amatorët ashtu edhe profesionistët.
                </p>
                <p>
                  Me kalimin e viteve, ne kemi pritur mijëra garues, nga fëmijë që bëjnë 
                  hapat e parë në botën e garimeve, deri tek pilotë profesionistë që 
                  trajnohen për gara ndërkombëtare.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative h-96 rounded-lg overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-racing-lime/20 to-racing-cyan/20" />
              <Image
                src="/images/track-aerial.jpg"
                alt="Kartodrom Albania Track"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-12 neon-text"
          >
            Pse të Zgjidhni Ne?
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-gray-900 rounded-lg border border-gray-800 hover:border-racing-lime/50 transition-colors"
              >
                <h3 className="text-2xl font-bold mb-3 text-racing-lime">
                  {feature.title}
                </h3>
                <p className="text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-center mb-12 neon-text"
          >
            Ekipi Ynë
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-32 h-32 mx-auto mb-4 bg-gray-800 rounded-full" />
                <h3 className="text-xl font-semibold mb-1">Instruktor {index + 1}</h3>
                <p className="text-gray-400">Ekspert i Certifikuar</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}