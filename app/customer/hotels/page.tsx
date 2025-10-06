'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'
import {
  MapPin,
  Calendar,
  Users,
  Search,
  Star,
  Filter,
  Wifi,
  Car,
  Coffee,
  Waves,
  Dumbbell,
  Utensils,
  Bed,
  Bath,
  Square,
  Heart,
  Share2,
  Eye,
  DollarSign,
  Clock,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import Navigation from '@/components/Navigation'

export default function HotelsPage() {
  const { t } = useLanguage()
  const [searchForm, setSearchForm] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    rooms: 1
  })

  const [searchResults, setSearchResults] = useState([
    {
      id: 1,
      name: 'Mogadishu Beach Resort',
      location: 'Lido Beach, Mogadishu',
      rating: 4.8,
      price: 120,
      originalPrice: 150,
      image: '/api/placeholder/400/300',
      amenities: ['WiFi', 'Parking', 'Pool', 'Restaurant', 'Spa'],
      description: 'Luxurious beachfront resort with stunning ocean views and world-class amenities.',
      distance: '2.5 km from city center',
      availability: 'Available',
      reviews: 127,
      stars: 5
    },
    {
      id: 2,
      name: 'Hargeisa Business Hotel',
      location: 'Downtown Hargeisa',
      rating: 4.5,
      price: 85,
      originalPrice: 100,
      image: '/api/placeholder/400/300',
      amenities: ['WiFi', 'Parking', 'Gym', 'Restaurant', 'Business Center'],
      description: 'Modern business hotel in the heart of Hargeisa with excellent facilities.',
      distance: '0.8 km from city center',
      availability: 'Available',
      reviews: 89,
      stars: 4
    },
    {
      id: 3,
      name: 'Berbera Seaside Inn',
      location: 'Berbera Port, Berbera',
      rating: 4.3,
      price: 65,
      originalPrice: 80,
      image: '/api/placeholder/400/300',
      amenities: ['WiFi', 'Parking', 'Restaurant', 'Bar'],
      description: 'Cozy seaside inn with traditional Somali hospitality and fresh seafood.',
      distance: '1.2 km from port',
      availability: 'Limited',
      reviews: 56,
      stars: 3
    },
    {
      id: 4,
      name: 'Kismayo Heritage Hotel',
      location: 'Kismayo City Center',
      rating: 4.6,
      price: 95,
      originalPrice: 110,
      image: '/api/placeholder/400/300',
      amenities: ['WiFi', 'Parking', 'Pool', 'Restaurant', 'Garden'],
      description: 'Heritage hotel combining traditional architecture with modern comfort.',
      distance: '1.5 km from city center',
      availability: 'Available',
      reviews: 73,
      stars: 4
    },
    {
      id: 5,
      name: 'Bosaso City Hotel',
      location: 'Bosaso Commercial District',
      rating: 4.2,
      price: 70,
      originalPrice: 85,
      image: '/api/placeholder/400/300',
      amenities: ['WiFi', 'Parking', 'Restaurant', 'Conference Room'],
      description: 'Contemporary hotel perfect for business travelers and tourists.',
      distance: '0.5 km from city center',
      availability: 'Available',
      reviews: 45,
      stars: 3
    },
    {
      id: 6,
      name: 'Garowe Palace Hotel',
      location: 'Garowe, Puntland',
      rating: 4.7,
      price: 110,
      originalPrice: 130,
      image: '/api/placeholder/400/300',
      amenities: ['WiFi', 'Parking', 'Pool', 'Spa', 'Restaurant', 'Gym'],
      description: 'Palace-style hotel offering luxury accommodation in the capital of Puntland.',
      distance: '3.0 km from city center',
      availability: 'Available',
      reviews: 98,
      stars: 5
    }
  ])

  const [filters, setFilters] = useState({
    priceRange: [0, 200],
    rating: 0,
    amenities: [] as string[],
    distance: 10
  })

  const [sortBy, setSortBy] = useState('recommended')
  const [viewMode, setViewMode] = useState('grid') // grid or list

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle search logic here
    console.log('Searching hotels:', searchForm)
  }

  const handleFilterChange = (filterType: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }))
  }

  const renderStars = (stars: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < stars ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return <Wifi className="w-4 h-4" />
      case 'parking': return <Car className="w-4 h-4" />
      case 'pool': return <Waves className="w-4 h-4" />
      case 'restaurant': return <Utensils className="w-4 h-4" />
      case 'gym': return <Dumbbell className="w-4 h-4" />
      case 'spa': return <Coffee className="w-4 h-4" />
      default: return <CheckCircle className="w-4 h-4" />
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navigation userType="customer" />

      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Find Your Perfect Hotel</h1>
              <p className="text-gray-600">Discover amazing accommodations across Somalia</p>
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-100"
          >
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Destination
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Where are you going?"
                      value={searchForm.destination}
                      onChange={(e) => setSearchForm(prev => ({ ...prev, destination: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Check-in
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="date"
                      value={searchForm.checkIn}
                      onChange={(e) => setSearchForm(prev => ({ ...prev, checkIn: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Check-out
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="date"
                      value={searchForm.checkOut}
                      onChange={(e) => setSearchForm(prev => ({ ...prev, checkOut: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Guests
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select
                      value={searchForm.guests}
                      onChange={(e) => setSearchForm(prev => ({ ...prev, guests: parseInt(e.target.value) }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                  >
                    <Search className="w-5 h-5" />
                    <span>Search Hotels</span>
                  </motion.button>
                </div>
              </div>
            </form>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:w-80 bg-white rounded-xl shadow-lg p-6 border border-gray-100 h-fit"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700">
                  Clear All
                </button>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={filters.priceRange[1]}
                    onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>$0</span>
                    <span>${filters.priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Minimum Rating</h4>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <label key={rating} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={filters.rating === rating}
                        onChange={(e) => handleFilterChange('rating', parseInt(e.target.value))}
                        className="text-blue-600"
                      />
                      <div className="flex items-center space-x-1">
                        {renderStars(rating)}
                        <span className="text-sm text-gray-600">& up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Amenities</h4>
                <div className="space-y-2">
                  {['WiFi', 'Parking', 'Pool', 'Restaurant', 'Gym', 'Spa'].map(amenity => (
                    <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.amenities.includes(amenity)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleFilterChange('amenities', [...filters.amenities, amenity])
                          } else {
                            handleFilterChange('amenities', filters.amenities.filter(a => a !== amenity))
                          }
                        }}
                        className="text-blue-600"
                      />
                      <span className="text-sm text-gray-600">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Results */}
            <div className="flex-1">
              {/* Results Header */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-100"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      {searchResults.length} hotels found
                    </h2>
                    <p className="text-gray-600">in {searchForm.destination || 'Somalia'}</p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="recommended">Recommended</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="distance">Distance</option>
                    </select>

                    <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
                      >
                        Grid
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`px-3 py-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'}`}
                      >
                        List
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Hotel Cards */}
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                {searchResults.map((hotel, index) => (
                  <motion.div
                    key={hotel.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className={`${viewMode === 'grid' ? 'flex flex-col' : 'flex flex-row'}`}>
                      {/* Hotel Image */}
                      <div className={`${viewMode === 'grid' ? 'h-48' : 'w-80 h-48'} relative`}>
                        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                          <div className="text-white text-center">
                            <Bed className="w-12 h-12 mx-auto mb-2" />
                            <p className="text-sm font-medium">{hotel.name}</p>
                          </div>
                        </div>

                        {/* Badges */}
                        <div className="absolute top-4 left-4 flex flex-col space-y-2">
                          {hotel.originalPrice > hotel.price && (
                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                              {Math.round(((hotel.originalPrice - hotel.price) / hotel.originalPrice) * 100)}% OFF
                            </span>
                          )}
                          <span className={`text-xs px-2 py-1 rounded-full ${hotel.availability === 'Available'
                            ? 'bg-green-500 text-white'
                            : 'bg-yellow-500 text-white'
                            }`}>
                            {hotel.availability}
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <div className="absolute top-4 right-4 flex flex-col space-y-2">
                          <button className="p-2 bg-white/80 hover:bg-white rounded-full transition-colors duration-200">
                            <Heart className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-2 bg-white/80 hover:bg-white rounded-full transition-colors duration-200">
                            <Share2 className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      </div>

                      {/* Hotel Details */}
                      <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-1">{hotel.name}</h3>
                            <div className="flex items-center space-x-2 text-gray-600 mb-2">
                              <MapPin className="w-4 h-4" />
                              <span className="text-sm">{hotel.location}</span>
                            </div>
                            <div className="flex items-center space-x-2 mb-2">
                              <div className="flex items-center space-x-1">
                                {renderStars(hotel.stars)}
                              </div>
                              <span className="text-sm text-gray-600">({hotel.reviews} reviews)</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="text-2xl font-bold text-gray-900">${hotel.price}</span>
                              {hotel.originalPrice > hotel.price && (
                                <span className="text-sm text-gray-500 line-through">${hotel.originalPrice}</span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">per night</p>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{hotel.description}</p>

                        {/* Amenities */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {hotel.amenities.slice(0, 5).map((amenity, idx) => (
                            <div key={idx} className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-full">
                              {getAmenityIcon(amenity)}
                              <span className="text-xs text-gray-600">{amenity}</span>
                            </div>
                          ))}
                          {hotel.amenities.length > 5 && (
                            <div className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-full">
                              <span className="text-xs text-gray-600">+{hotel.amenities.length - 5} more</span>
                            </div>
                          )}
                        </div>

                        {/* Distance and Rating */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{hotel.distance}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span>{hotel.rating}</span>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                          >
                            <span>Book Now</span>
                            <ArrowRight className="w-4 h-4" />
                          </motion.button>

                          <button className="p-3 border border-gray-300 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                            <Eye className="w-5 h-5 text-gray-600" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Load More */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-center mt-8"
              >
                <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                  Load More Hotels
                </button>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
