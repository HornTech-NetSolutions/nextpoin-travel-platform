'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'
import {
  Package,
  MapPin,
  User,
  Truck,
  DollarSign,
  Clock,
  Weight,
  Search,
  Filter,
  ArrowRight
} from 'lucide-react'
import Navigation from '@/components/Navigation'

export default function CustomerCargoPage() {
  const { t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'delivered' | 'intransit' | 'processing' | 'delayed'>('all')

  const shipments = [
    {
      id: 'CG001',
      trackingNumber: 'CG123456789',
      senderName: 'Ahmed Hassan',
      receiverName: 'Fatima Ali',
      from: 'Mogadishu, Somalia',
      to: 'Dubai, UAE',
      weight: 25.5,
      dimensions: '50x40x30 cm',
      type: 'Documents',
      status: 'In Transit',
      shippingDate: '2024-01-15',
      expectedDelivery: '2024-01-20',
      actualDelivery: null as string | null,
      cost: 150,
      currency: 'USD',
      carrier: 'DHL Express'
    },
    {
      id: 'CG002',
      trackingNumber: 'CG234567890',
      senderName: 'Omar Mohamed',
      receiverName: 'Aisha Ibrahim',
      from: 'Hargeisa, Somalia',
      to: 'Istanbul, Turkey',
      weight: 45.2,
      dimensions: '80x60x40 cm',
      type: 'Electronics',
      status: 'Delivered',
      shippingDate: '2024-01-16',
      expectedDelivery: '2024-01-22',
      actualDelivery: '2024-01-21',
      cost: 280,
      currency: 'USD',
      carrier: 'FedEx'
    },
    {
      id: 'CG003',
      trackingNumber: 'CG345678901',
      senderName: 'Hassan Abdi',
      receiverName: 'Maryam Ahmed',
      from: 'Kismayo, Somalia',
      to: 'Addis Ababa, Ethiopia',
      weight: 12.8,
      dimensions: '30x25x20 cm',
      type: 'Clothing',
      status: 'Processing',
      shippingDate: '2024-01-17',
      expectedDelivery: '2024-01-25',
      actualDelivery: null as string | null,
      cost: 85,
      currency: 'USD',
      carrier: 'UPS'
    }
  ]

  const formatDate = (date: string | null) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const filtered = shipments.filter(s => {
    const q = searchTerm.toLowerCase()
    const matches =
      s.trackingNumber.toLowerCase().includes(q) ||
      s.senderName.toLowerCase().includes(q) ||
      s.receiverName.toLowerCase().includes(q) ||
      s.from.toLowerCase().includes(q) ||
      s.to.toLowerCase().includes(q)
    const statusKey = s.status.toLowerCase().replace(' ', '')
    const matchesFilter = filterStatus === 'all' || statusKey === filterStatus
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
              <h1 className="text-2xl font-bold text-gray-900">Cargo & Logistics</h1>
              <p className="text-gray-600">Track and book shipments worldwide</p>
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
                    placeholder="Search by tracking, sender, receiver, or location..."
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
                  <option value="delivered">Delivered</option>
                  <option value="intransit">In Transit</option>
                  <option value="processing">Processing</option>
                  <option value="delayed">Delayed</option>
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
            {filtered.map((s, index) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-6"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Package className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{s.trackingNumber}</p>
                      <p className="text-xs text-gray-500">ID: {s.id}</p>
                      <div className="mt-2 space-y-1 text-sm text-gray-700">
                        <div className="flex items-center space-x-2">
                          <User className="w-3 h-3 text-gray-400" />
                          <span>From: {s.senderName}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="w-3 h-3 text-gray-400" />
                          <span>To: {s.receiverName}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span>{s.from}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span>{s.to}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Weight className="w-3 h-3 text-gray-400" />
                          <span>{s.weight} kg • {s.dimensions}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Truck className="w-4 h-4 text-gray-400" />
                          <span>{s.carrier}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <DollarSign className="w-4 h-4 text-gray-400" />
                      <span className="text-2xl font-bold text-gray-900">{s.cost}</span>
                      <span className="text-xs text-gray-500">{s.currency}</span>
                    </div>
                    <div className="mt-2 text-sm text-gray-700 space-y-1">
                      <div>Shipped: {formatDate(s.shippingDate)}</div>
                      <div>Expected: {formatDate(s.expectedDelivery)}</div>
                      {s.actualDelivery && <div>Delivered: {formatDate(s.actualDelivery)}</div>}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                  >
                    <span>Book Shipment</span>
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


