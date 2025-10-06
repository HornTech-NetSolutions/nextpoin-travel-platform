'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import {
  Home,
  Plane,
  MapPin,
  Car,
  FileText,
  Package,
  Building,
  Compass,
  User,
  Menu,
  X,
  Bell,
  Search
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import LanguageToggle from './LanguageToggle'
import { usePathname } from 'next/navigation'

interface NavigationProps {
  userType: 'customer' | 'admin'
}

const customerNavItems = [
  { icon: Home, label: 'nav.home', href: '/customer/dashboard' },
  { icon: Plane, label: 'nav.flights', href: '/customer/flights' },
  { icon: MapPin, label: 'nav.hotels', href: '/customer/hotels' },
  { icon: Car, label: 'nav.transfers', href: '/customer/transfers' },
  { icon: Compass, label: 'nav.tours', href: '/customer/tours' },
  { icon: FileText, label: 'nav.visas', href: '/customer/visas' },
  { icon: Package, label: 'nav.cargo', href: '/customer/cargo' },
  { icon: Building, label: 'nav.rentals', href: '/customer/rentals' },
]

const adminNavItems = [
  { icon: Home, label: 'nav.dashboard', href: '/admin/dashboard' },
  { icon: Plane, label: 'nav.flights', href: '/admin/flights' },
  { icon: MapPin, label: 'nav.hotels', href: '/admin/hotels' },
  { icon: Car, label: 'nav.transfers', href: '/admin/transfers' },
  { icon: Compass, label: 'nav.tours', href: '/admin/tours' },
  { icon: FileText, label: 'nav.visas', href: '/admin/visas' },
  { icon: Package, label: 'nav.cargo', href: '/admin/cargo' },
  { icon: Building, label: 'nav.rentals', href: '/admin/rentals' },
  { icon: User, label: 'nav.customers', href: '/admin/customers' },
  { icon: Bell, label: 'nav.analytics', href: '/admin/analytics' },
  { icon: FileText, label: 'nav.reports', href: '/admin/reports' },
]

export default function Navigation({ userType }: NavigationProps) {
  const { t } = useLanguage()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navItems = userType === 'customer' ? customerNavItems : adminNavItems

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex fixed left-0 top-0 flex-col w-64 bg-white shadow-lg h-screen z-40">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Nextpoint</h1>
              <p className="text-sm text-gray-500 capitalize">{userType} Portal</p>
            </div>
          </div>
        </div>

        {/* User Card (between logo and menu) */}
        {(
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">John Doe</p>
                <p className="text-sm text-gray-500">{userType === 'admin' ? 'Admin' : 'Customer'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Items (scrollable) */}
        <div className="flex-1 px-4 py-6 overflow-y-auto min-h-0">
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = pathname?.startsWith(item.href)
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ x: 4 }}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{t(item.label)}</span>
                </motion.a>
              )
            })}
          </div>
        </div>

        {/* Bottom profile removed to avoid duplication with top card */}
      </nav>

      {/* Spacer to offset fixed sidebar on desktop */}
      <div className="hidden lg:block w-64 flex-shrink-0" aria-hidden="true" />

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        {/* Mobile Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Plane className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-lg font-bold text-gray-900">Nextpoint</h1>
            </div>

            <div className="flex items-center space-x-2">
              <LanguageToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-40"
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-50 overflow-y-auto"
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                        <Plane className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h1 className="text-xl font-bold text-gray-900">Nextpoint</h1>
                        <p className="text-sm text-gray-500 capitalize">{userType} Portal</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="space-y-2">
                    {navItems.map((item) => {
                      const isActive = pathname?.startsWith(item.href)
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{t(item.label)}</span>
                        </a>
                      )
                    })}
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">John Doe</p>
                      <p className="text-sm text-gray-500">{userType === 'customer' ? 'Customer' : 'Admin'}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
