'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '@/contexts/LanguageContext'
import { Eye, EyeOff, Mail, Lock, User, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

interface LoginFormProps {
  userType: 'customer' | 'admin'
  onUserTypeChange: (type: 'customer' | 'admin') => void
}

export default function LoginForm({ userType, onUserTypeChange }: LoginFormProps) {
  const { t } = useLanguage()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Demo redirect based on selected user type
    const target = userType === 'customer' ? '/customer/dashboard' : '/admin/dashboard'
    router.push(target)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      {/* User Type Toggle */}
      <div className="flex bg-white/10 backdrop-blur-sm rounded-lg p-1 mb-8">
        <button
          onClick={() => onUserTypeChange('customer')}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md transition-all duration-200 ${userType === 'customer'
            ? 'bg-white text-blue-600 shadow-lg'
            : 'text-white hover:bg-white/10'
            }`}
        >
          <User className="w-5 h-5" />
          <span className="font-medium">{t('login.customer')}</span>
        </button>
        <button
          onClick={() => onUserTypeChange('admin')}
          className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md transition-all duration-200 ${userType === 'admin'
            ? 'bg-white text-blue-600 shadow-lg'
            : 'text-white hover:bg-white/10'
            }`}
        >
          <Shield className="w-5 h-5" />
          <span className="font-medium">{t('login.admin')}</span>
        </button>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
            {t('login.email')}
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter your email"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
            {t('login.password')}
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full pl-10 pr-12 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors duration-200"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="remember"
              checked={formData.remember}
              onChange={handleInputChange}
              className="w-4 h-4 text-blue-600 bg-white/10 border-white/20 rounded focus:ring-blue-500 focus:ring-2"
            />
            <span className="ml-2 text-sm text-white">{t('login.remember')}</span>
          </label>
          <button
            type="button"
            className="text-sm text-blue-300 hover:text-white transition-colors duration-200"
          >
            {t('login.forgot')}
          </button>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {t('login.signin')}
        </motion.button>

        <div className="text-center">
          <span className="text-white/70 text-sm">{t('login.noAccount')} </span>
          <button
            type="button"
            className="text-blue-300 hover:text-white font-medium text-sm transition-colors duration-200"
          >
            {t('login.signup')}
          </button>
        </div>
      </form>
    </motion.div>
  )
}
