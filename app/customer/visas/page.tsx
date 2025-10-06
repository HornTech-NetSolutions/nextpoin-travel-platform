'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'
import {
  Globe,
  Search,
  Filter,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  ArrowRight,
  MapPin
} from 'lucide-react'
import Navigation from '@/components/Navigation'

type VisaStatus = 'Available' | 'Processing' | 'Paused'

export default function CustomerVisasPage() {
  const { t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'available' | 'processing' | 'paused'>('all')

  const visas = [
    {
      id: 'VS-UE-TOUR',
      destination: 'United Arab Emirates',
      type: 'Tourist Visa',
      processingTime: '3-5 days',
      price: 150,
      currency: 'USD',
      status: 'Available' as VisaStatus
    },
    {
      id: 'VS-TR-BUS',
      destination: 'Turkey',
      type: 'Business Visa',
      processingTime: '5-7 days',
      price: 200,
      currency: 'USD',
      status: 'Processing' as VisaStatus
    },
    {
      id: 'VS-ET-TRN',
      destination: 'Ethiopia',
      type: 'Transit Visa',
      processingTime: '2-3 days',
      price: 80,
      currency: 'USD',
      status: 'Available' as VisaStatus
    },
    {
      id: 'VS-SA-HAJ',
      destination: 'Saudi Arabia',
      type: 'Hajj Visa',
      processingTime: '7-10 days',
      price: 300,
      currency: 'USD',
      status: 'Paused' as VisaStatus
    }
  ]

  const getStatusBadge = (status: VisaStatus) => {
    const base = 'inline-flex items-center px-2 py-1 text-xs font-medium rounded-full'
    switch (status) {
      case 'Available':
        return <span className={`${base} bg-green-100 text-green-800`}><CheckCircle className="w-4 h-4 mr-1" />Available</span>
      case 'Processing':
        return <span className={`${base} bg-blue-100 text-blue-800`}><Clock className="w-4 h-4 mr-1" />Processing</span>
      case 'Paused':
        return <span className={`${base} bg-yellow-100 text-yellow-800`}><AlertCircle className="w-4 h-4 mr-1" />Paused</span>
      default:
        return <span className={`${base} bg-gray-100 text-gray-800`}><XCircle className="w-4 h-4 mr-1" />Unknown</span>
    }
  }

  const filteredVisas = visas.filter(v => {
    const q = searchTerm.toLowerCase()
    const matches =
      v.destination.toLowerCase().includes(q) ||
      v.type.toLowerCase().includes(q)
    const matchesFilter = filterStatus === 'all' || v.status.toLowerCase() === filterStatus
    return matches && matchesFilter
  })

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navigation userType="customer" />

      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Visa Services</h1>
              <p className="text-gray-600">Apply for tourist, business, transit and Hajj visas</p>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Search and Filters */}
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
                    placeholder="Search by destination or visa type..."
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
                  <option value="available">Available</option>
                  <option value="processing">Processing</option>
                  <option value="paused">Paused</option>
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
            {filteredVisas.map((v, index) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Globe className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{v.type}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-700">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <span>{v.destination}</span>
                      </div>
                      <div className="mt-2 flex items-center space-x-2 text-sm text-gray-700">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>Processing: {v.processingTime}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-2xl font-bold text-gray-900">{v.price}</span>
                      <span className="text-xs text-gray-500">{v.currency}</span>
                    </div>
                    <div className="mt-2">{getStatusBadge(v.status)}</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                  >
                    <span>Apply Now</span>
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


