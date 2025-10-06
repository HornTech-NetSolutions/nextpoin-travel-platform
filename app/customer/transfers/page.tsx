'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'
import {
  MapPin,
  Car,
  Search,
  Filter,
  Clock,
  DollarSign,
  Users,
  CheckCircle,
  AlertCircle,
  XCircle,
  ArrowRight
} from 'lucide-react'
import Navigation from '@/components/Navigation'

type TransferStatus = 'Active' | 'Maintenance' | 'Inactive'

export default function CustomerTransfersPage() {
  const { t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'maintenance' | 'inactive'>('all')

  const transfers = [
    {
      id: 'TR001',
      type: 'Airport Transfer',
      vehicle: 'Luxury Sedan',
      from: 'Mogadishu Airport (MGQ)',
      to: 'Mogadishu Grand Hotel',
      capacity: 4,
      price: 50,
      currency: 'USD',
      duration: '45 minutes',
      status: 'Active' as TransferStatus
    },
    {
      id: 'TR002',
      type: 'City Tour',
      vehicle: 'Mini Bus',
      from: 'Hargeisa City Center',
      to: 'Multiple Locations',
      capacity: 12,
      price: 120,
      currency: 'USD',
      duration: '4 hours',
      status: 'Active' as TransferStatus
    },
    {
      id: 'TR003',
      type: 'Meet & Greet',
      vehicle: 'SUV',
      from: 'Kismayo Airport (KMU)',
      to: 'Kismayo Beach Resort',
      capacity: 6,
      price: 75,
      currency: 'USD',
      duration: '30 minutes',
      status: 'Maintenance' as TransferStatus
    }
  ]

  const getStatusColor = (status: TransferStatus) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Maintenance': return 'bg-yellow-100 text-yellow-800'
      case 'Inactive': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: TransferStatus) => {
    switch (status) {
      case 'Active': return <CheckCircle className="w-4 h-4" />
      case 'Maintenance': return <AlertCircle className="w-4 h-4" />
      case 'Inactive': return <XCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  const filteredTransfers = transfers.filter(t => {
    const matchesSearch =
      t.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.vehicle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.to.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || t.status.toLowerCase() === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navigation userType="customer" />

      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Transfers & Transport</h1>
              <p className="text-gray-600">Book airport transfers and city transport</p>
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
                    placeholder="Search transfers by type, vehicle, or route..."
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
                  <option value="maintenance">Maintenance</option>
                  <option value="inactive">Inactive</option>
                </select>
                <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                  <Filter className="w-4 h-4" />
                  <span>More Filters</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Transfers List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTransfers.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Car className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{t.type}</p>
                      <p className="text-sm text-gray-600">{t.vehicle} • Capacity {t.capacity}</p>
                      <div className="mt-2 space-y-1 text-sm text-gray-700">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>{t.from}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>{t.to}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span>{t.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-2xl font-bold text-gray-900">{t.price}</span>
                      <span className="text-xs text-gray-500">{t.currency}</span>
                    </div>
                    <div className="mt-2">
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(t.status)}`}>
                        {getStatusIcon(t.status)}
                        <span className="ml-1">{t.status}</span>
                      </span>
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


