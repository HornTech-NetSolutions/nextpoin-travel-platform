'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'
import {
  Home,
  Car,
  MapPin,
  Users,
  DollarSign,
  Star,
  Search,
  Filter,
  ArrowRight
} from 'lucide-react'
import Navigation from '@/components/Navigation'

type RentalCategory = 'Accommodation' | 'Vehicle'

export default function CustomerRentalsPage() {
  const { t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState<'all' | 'accommodation' | 'vehicle'>('all')

  const rentals = [
    {
      id: 'RT001',
      name: 'Luxury Villa in Mogadishu',
      type: 'Villa',
      category: 'Accommodation' as RentalCategory,
      location: 'Mogadishu, Somalia',
      address: 'Lido Beach, Mogadishu',
      bedrooms: 4,
      bathrooms: 3,
      capacity: 8,
      price: 200,
      currency: 'USD',
      period: 'per night',
      rating: 4.8
    },
    {
      id: 'RT002',
      name: 'Toyota Camry 2023',
      type: 'Sedan',
      category: 'Vehicle' as RentalCategory,
      location: 'Hargeisa, Somalia',
      address: 'Airport Road, Hargeisa',
      bedrooms: null as number | null,
      bathrooms: null as number | null,
      capacity: 5,
      price: 80,
      currency: 'USD',
      period: 'per day',
      rating: 4.6
    },
    {
      id: 'RT003',
      name: 'Beach House Kismayo',
      type: 'House',
      category: 'Accommodation' as RentalCategory,
      location: 'Kismayo, Somalia',
      address: 'Beach Road, Kismayo',
      bedrooms: 3,
      bathrooms: 2,
      capacity: 6,
      price: 150,
      currency: 'USD',
      period: 'per night',
      rating: 4.9
    }
  ]

  const filtered = rentals.filter(r => {
    const q = searchTerm.toLowerCase()
    const matches =
      r.name.toLowerCase().includes(q) ||
      r.type.toLowerCase().includes(q) ||
      r.location.toLowerCase().includes(q)
    const matchesCategory = filterCategory === 'all' || r.category.toLowerCase() === filterCategory
    return matches && matchesCategory
  })

  const categoryIcon = (c: RentalCategory) => (c === 'Accommodation' ? <Home className="w-5 h-5 text-blue-600" /> : <Car className="w-5 h-5 text-blue-600" />)

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navigation userType="customer" />

      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Rentals</h1>
              <p className="text-gray-600">Find homes and vehicles for your trip</p>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Search & Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search rentals by name, type, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value as any)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All</option>
                  <option value="accommodation">Accommodation</option>
                  <option value="vehicle">Vehicle</option>
                </select>
                <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  <Filter className="w-4 h-4" />
                  <span>More Filters</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((r, index) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      {categoryIcon(r.category)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{r.name}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-700">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{r.location}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{r.address}</p>
                      <div className="mt-2 text-sm text-gray-700">
                        {r.category === 'Accommodation' ? (
                          <span>{r.bedrooms} bed • {r.bathrooms} bath • Capacity {r.capacity}</span>
                        ) : (
                          <span>{r.type} • Capacity {r.capacity}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-2xl font-bold text-gray-900">{r.price}</span>
                      <span className="text-xs text-gray-500">{r.currency}</span>
                    </div>
                    <p className="text-xs text-gray-500">/{r.period}</p>
                    <div className="mt-2 flex items-center justify-end space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-700">{r.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}


