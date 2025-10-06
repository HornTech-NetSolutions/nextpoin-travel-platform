'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  Plane,
  MapPin,
  Car,
  FileText,
  Package,
  Building,
  Compass,
  AlertCircle,
  CheckCircle,
  Clock,
  Star,
  Settings
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import AdminStatsCard from '@/components/AdminStatsCard'

export default function AdminDashboard() {
  const { t } = useLanguage()

  const stats = [
    {
      icon: DollarSign,
      title: 'Total Revenue',
      value: '$125,430',
      change: '+12.5%',
      changeType: 'positive' as const,
      color: 'green'
    },
    {
      icon: Users,
      title: 'Active Customers',
      value: '2,847',
      change: '+8.2%',
      changeType: 'positive' as const,
      color: 'blue'
    },
    {
      icon: Calendar,
      title: 'Total Bookings',
      value: '1,234',
      change: '+15.3%',
      changeType: 'positive' as const,
      color: 'purple'
    },
    {
      icon: TrendingUp,
      title: 'Conversion Rate',
      value: '24.8%',
      change: '+2.1%',
      changeType: 'positive' as const,
      color: 'orange'
    }
  ]

  const recentBookings = [
    {
      id: 'BK001',
      customer: 'Ahmed Hassan',
      service: 'Flight to Dubai',
      amount: '$450',
      status: 'Confirmed',
      date: '2024-01-15',
      time: '10:30 AM'
    },
    {
      id: 'BK002',
      customer: 'Fatima Ali',
      service: 'Hotel in Istanbul',
      amount: '$120',
      status: 'Pending',
      date: '2024-01-15',
      time: '11:45 AM'
    },
    {
      id: 'BK003',
      customer: 'Omar Mohamed',
      service: 'Visa Processing',
      amount: '$80',
      status: 'In Progress',
      date: '2024-01-15',
      time: '02:15 PM'
    },
    {
      id: 'BK004',
      customer: 'Aisha Ibrahim',
      service: 'Tour Package',
      amount: '$1,200',
      status: 'Confirmed',
      date: '2024-01-15',
      time: '03:30 PM'
    }
  ]

  const serviceStats = [
    { name: 'Flights', bookings: 456, revenue: '$45,600', icon: Plane, color: 'blue' },
    { name: 'Hotels', bookings: 234, revenue: '$23,400', icon: MapPin, color: 'green' },
    { name: 'Transfers', bookings: 189, revenue: '$9,450', icon: Car, color: 'purple' },
    { name: 'Tours', bookings: 123, revenue: '$36,900', icon: Compass, color: 'orange' },
    { name: 'Visas', bookings: 156, revenue: '$12,480', icon: FileText, color: 'teal' },
    { name: 'Cargo', bookings: 67, revenue: '$8,040', icon: Package, color: 'red' },
    { name: 'Rentals', bookings: 89, revenue: '$17,800', icon: Building, color: 'blue' }
  ]

  const pendingTasks = [
    { task: 'Review visa applications', priority: 'High', due: '2 hours' },
    { task: 'Process refund requests', priority: 'Medium', due: '4 hours' },
    { task: 'Update flight schedules', priority: 'Low', due: '1 day' },
    { task: 'Customer complaint resolution', priority: 'High', due: '6 hours' }
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navigation userType="admin" />

      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back! Here's your business overview</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-4 py-2 bg-red-50 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-red-600">{pendingTasks.length} Pending Tasks</span>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <AdminStatsCard
                key={stat.title}
                icon={stat.icon}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                changeType={stat.changeType}
                color={stat.color}
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* Charts and Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Revenue Overview</h3>
              <div className="h-64 flex items-center justify-center bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <div className="text-center">
                  <TrendingUp className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600">Revenue chart will be displayed here</p>
                  <p className="text-sm text-gray-500">Integration with chart library needed</p>
                </div>
              </div>
            </motion.div>

            {/* Service Performance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Performance</h3>
              <div className="space-y-4">
                {serviceStats.map((service, index) => (
                  <div key={service.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 bg-${service.color}-100 rounded-lg flex items-center justify-center`}>
                        <service.icon className={`w-5 h-5 text-${service.color}-600`} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{service.name}</p>
                        <p className="text-sm text-gray-600">{service.bookings} bookings</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{service.revenue}</p>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">4.8</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Recent Activity and Tasks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Bookings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Bookings</h3>
              <div className="space-y-4">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{booking.customer}</p>
                        <p className="text-sm text-gray-600">{booking.service}</p>
                        <p className="text-xs text-gray-500">{booking.date} at {booking.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{booking.amount}</p>
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                        booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Pending Tasks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Pending Tasks</h3>
              <div className="space-y-4">
                {pendingTasks.map((task, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${task.priority === 'High' ? 'bg-red-100' :
                        task.priority === 'Medium' ? 'bg-yellow-100' : 'bg-green-100'
                        }`}>
                        <Clock className={`w-5 h-5 ${task.priority === 'High' ? 'text-red-600' :
                          task.priority === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                          }`} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{task.task}</p>
                        <p className="text-sm text-gray-600">Due in {task.due}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${task.priority === 'High' ? 'bg-red-100 text-red-800' :
                        task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-8 bg-white rounded-xl shadow-lg p-6 border border-gray-100"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { icon: Plane, label: 'Add Flight', href: '/admin/flights/add' },
                { icon: MapPin, label: 'Add Hotel', href: '/admin/hotels/add' },
                { icon: Users, label: 'View Customers', href: '/admin/customers' },
                { icon: FileText, label: 'Generate Report', href: '/admin/reports' },
                { icon: Calendar, label: 'Schedule', href: '/admin/schedule' },
                { icon: Settings, label: 'Settings', href: '/admin/settings' }
              ].map((action, index) => (
                <motion.a
                  key={action.label}
                  href={action.href}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <action.icon className="w-6 h-6 text-gray-600 mb-2" />
                  <span className="text-sm font-medium text-gray-700 text-center">{action.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
