'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'
import {
  Compass,
  MapPin,
  Search,
  Filter,
  Clock,
  Users,
  DollarSign,
  Star,
  ArrowRight
} from 'lucide-react'
import Navigation from '@/components/Navigation'

export default function CustomerToursPage() {
  const { t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'scheduled' | 'completed' | 'cancelled'>('all')
  const [sortBy, setSortBy] = useState<'recommended' | 'price-low' | 'price-high' | 'rating' | 'duration'>('recommended')

  const tours = [
    {
      id: 'TO001',
      name: 'Somalia Heritage Tour',
      type: 'Cultural Tour',
      duration: '7 days',
      durationDays: 7,
      destinations: ['Mogadishu', 'Hargeisa', 'Berbera'],
      maxParticipants: 15,
      currentBookings: 8,
      price: 1200,
      currency: 'USD',
      status: 'Active',
      rating: 4.8
    },
    {
      id: 'TO002',
      name: 'Honeymoon Paradise',
      type: 'Romantic Getaway',
      duration: '5 days',
      durationDays: 5,
      destinations: ['Kismayo Beach', 'Lamu Island'],
      maxParticipants: 2,
      currentBookings: 1,
      price: 2500,
      currency: 'USD',
      status: 'Active',
      rating: 4.7
    },
    {
      id: 'TO003',
      name: 'Multi-Country Adventure',
      type: 'Adventure Tour',
      duration: '14 days',
      durationDays: 14,
      destinations: ['Somalia', 'Ethiopia', 'Kenya'],
      maxParticipants: 20,
      currentBookings: 12,
      price: 3500,
      currency: 'USD',
      status: 'Scheduled',
      rating: 4.6
    }
  ]

  const filteredTours = tours
    .filter(t => {
      const matchesSearch =
        t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.destinations.some(d => d.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesFilter = filterStatus === 'all' || t.status.toLowerCase() === filterStatus
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price
        case 'price-high': return b.price - a.price
        case 'rating': return b.rating - a.rating
        case 'duration': return a.durationDays - b.durationDays
        default: return 0
      }
    })

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navigation userType="customer" />

      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Explore Tours</h1>
              <p className="text-gray-600">Discover curated experiences and travel packages</p>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Search and Filter */}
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
                    placeholder="Search tours by name, type, or destinations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="duration">Shortest Duration</option>
                </select>
                <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  <Filter className="w-4 h-4" />
                  <span>More Filters</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Tours Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTours.map((tour, index) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                        <Compass className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{tour.name}</h3>
                        <p className="text-sm text-gray-600">{tour.type} • {tour.duration}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-gray-700">
                          {tour.destinations.map((d, i) => (
                            <span key={i} className="inline-flex items-center space-x-1">
                              <MapPin className="w-3 h-3 text-gray-400" />
                              <span>{d}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <span className="text-2xl font-bold text-gray-900">{tour.price}</span>
                        <span className="text-xs text-gray-500">{tour.currency}</span>
                      </div>
                      <div className="mt-2 flex items-center justify-end space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-700">{tour.rating}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-sm text-gray-700">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>
                        {tour.currentBookings}/{tour.maxParticipants} booked
                      </span>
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
                </div>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}


