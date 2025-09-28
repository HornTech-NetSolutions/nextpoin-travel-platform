'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'so' | 'ar'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.flights': 'Flights',
    'nav.hotels': 'Hotels',
    'nav.transfers': 'Transfers',
    'nav.visas': 'Visas',
    'nav.cargo': 'Cargo',
    'nav.rentals': 'Rentals',
    'nav.tours': 'Tours',
    'nav.profile': 'Profile',
    'nav.dashboard': 'Dashboard',
    'nav.analytics': 'Analytics',
    'nav.customers': 'Customers',
    'nav.reports': 'Reports',

    // Login
    'login.title': 'Welcome to Nextpoint',
    'login.subtitle': 'Your trusted travel and logistics partner',
    'login.customer': 'Customer Login',
    'login.admin': 'Admin/Staff Login',
    'login.email': 'Email Address',
    'login.password': 'Password',
    'login.remember': 'Remember me',
    'login.forgot': 'Forgot password?',
    'login.signin': 'Sign In',
    'login.noAccount': "Don't have an account?",
    'login.signup': 'Sign Up',

    // Common
    'common.search': 'Search',
    'common.book': 'Book Now',
    'common.view': 'View Details',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.confirm': 'Confirm',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',

    // Dashboard
    'dashboard.welcome': 'Welcome back',
    'dashboard.overview': 'Overview',
    'dashboard.recentBookings': 'Recent Bookings',
    'dashboard.upcomingTrips': 'Upcoming Trips',
    'dashboard.totalRevenue': 'Total Revenue',
    'dashboard.totalBookings': 'Total Bookings',
    'dashboard.activeCustomers': 'Active Customers',
    'dashboard.pendingRequests': 'Pending Requests',
  },
  so: {
    // Navigation
    'nav.home': 'Guriga',
    'nav.flights': 'Duulimaadyada',
    'nav.hotels': 'Huteelada',
    'nav.transfers': 'Wareegidda',
    'nav.visas': 'Fiisaska',
    'nav.cargo': 'Alaabta',
    'nav.rentals': 'Kiraynta',
    'nav.tours': 'Safarka',
    'nav.profile': 'Profile',
    'nav.dashboard': 'Dashboard',
    'nav.analytics': 'Tirakoobka',
    'nav.customers': 'Macmiilada',
    'nav.reports': 'Warbixinnada',

    // Login
    'login.title': 'Ku soo dhawoow Nextpoint',
    'login.subtitle': 'Shirkaddaada aamin ah ee safarka iyo maareynta',
    'login.customer': 'Geli Macmiil',
    'login.admin': 'Geli Maamul',
    'login.email': 'Ciwaanka Email',
    'login.password': 'Furaha',
    'login.remember': 'I xusuuso',
    'login.forgot': 'Furaha maqan?',
    'login.signin': 'Geli',
    'login.noAccount': 'Ma haysaa akoon?',
    'login.signup': 'Diiwaan gal',

    // Common
    'common.search': 'Raadi',
    'common.book': 'Buug Hadda',
    'common.view': 'Fiiri Faahfaahinta',
    'common.edit': 'Wax ka beddel',
    'common.delete': 'Tirtir',
    'common.save': 'Keydi',
    'common.cancel': 'Jooji',
    'common.confirm': 'Xaqiiji',
    'common.loading': 'Waa la soo dejinayaa...',
    'common.error': 'Qalad',
    'common.success': 'Guul',

    // Dashboard
    'dashboard.welcome': 'Ku soo dhawoow',
    'dashboard.overview': 'Dulmar',
    'dashboard.recentBookings': 'Buugista Dhowaan',
    'dashboard.upcomingTrips': 'Safarro Dhowaan',
    'dashboard.totalRevenue': 'Dakhliga Guud',
    'dashboard.totalBookings': 'Buugista Guud',
    'dashboard.activeCustomers': 'Macmiilada Firfircoon',
    'dashboard.pendingRequests': 'Codsiga Sugaya',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.flights': 'الطيران',
    'nav.hotels': 'الفنادق',
    'nav.transfers': 'الانتقالات',
    'nav.visas': 'التأشيرات',
    'nav.cargo': 'البضائع',
    'nav.rentals': 'الإيجارات',
    'nav.tours': 'الجولات',
    'nav.profile': 'الملف الشخصي',
    'nav.dashboard': 'لوحة التحكم',
    'nav.analytics': 'التحليلات',
    'nav.customers': 'العملاء',
    'nav.reports': 'التقارير',

    // Login
    'login.title': 'مرحباً بك في Nextpoint',
    'login.subtitle': 'شريكك الموثوق في السفر والخدمات اللوجستية',
    'login.customer': 'تسجيل دخول العميل',
    'login.admin': 'تسجيل دخول الإدارة',
    'login.email': 'عنوان البريد الإلكتروني',
    'login.password': 'كلمة المرور',
    'login.remember': 'تذكرني',
    'login.forgot': 'نسيت كلمة المرور؟',
    'login.signin': 'تسجيل الدخول',
    'login.noAccount': 'ليس لديك حساب؟',
    'login.signup': 'إنشاء حساب',

    // Common
    'common.search': 'بحث',
    'common.book': 'احجز الآن',
    'common.view': 'عرض التفاصيل',
    'common.edit': 'تعديل',
    'common.delete': 'حذف',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.confirm': 'تأكيد',
    'common.loading': 'جاري التحميل...',
    'common.error': 'خطأ',
    'common.success': 'نجح',

    // Dashboard
    'dashboard.welcome': 'مرحباً بعودتك',
    'dashboard.overview': 'نظرة عامة',
    'dashboard.recentBookings': 'الحجوزات الأخيرة',
    'dashboard.upcomingTrips': 'الرحلات القادمة',
    'dashboard.totalRevenue': 'إجمالي الإيرادات',
    'dashboard.totalBookings': 'إجمالي الحجوزات',
    'dashboard.activeCustomers': 'العملاء النشطون',
    'dashboard.pendingRequests': 'الطلبات المعلقة',
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && ['en', 'so', 'ar'].includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
