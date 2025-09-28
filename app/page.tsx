'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'
import { Plane, MapPin, Star, Users, TrendingUp, Shield } from 'lucide-react'
import LanguageToggle from '@/components/LanguageToggle'
import LoginForm from '@/components/LoginForm'

export default function HomePage() {
  const { t } = useLanguage()
  const [userType, setUserType] = useState<'customer' | 'admin'>('customer')

  const features = [
    {
      icon: Plane,
      title: 'Flights',
      description: 'Book flights to any destination worldwide'
    },
    {
      icon: MapPin,
      title: 'Hotels',
      description: 'Find and book accommodations'
    },
    {
      icon: Users,
      title: 'Tours',
      description: 'Multi-country tour packages'
    },
    {
      icon: Shield,
      title: 'Visa Services',
      description: 'Visa processing and immigration support'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-somali-600 via-primary-600 to-somali-800 star-pattern">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-10 p-6">
        <div className="flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <Plane className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-white">Nextpoint</h1>
          </motion.div>

          <LanguageToggle />
        </div>
      </header>

      <div className="flex min-h-screen">
        {/* Left Side - Branding & Features */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-lg"
          >
            <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
              {t('login.title')}
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              {t('login.subtitle')}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                >
                  <feature.icon className="w-8 h-8 text-blue-300 mb-2" />
                  <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                  <p className="text-white/70 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center space-x-4 text-white/60">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span className="text-sm">Trusted by 10,000+ travelers</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center mb-8 lg:hidden"
            >
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  <Plane className="w-7 h-7 text-blue-600" />
                </div>
                <h1 className="text-3xl font-bold text-white">Nextpoint</h1>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {t('login.title')}
              </h2>
              <p className="text-white/80">
                {t('login.subtitle')}
              </p>
            </motion.div>

            <LoginForm userType={userType} onUserTypeChange={setUserType} />
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full"
        />
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 0.9, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full"
        />
      </div>
    </div>
  )
}
