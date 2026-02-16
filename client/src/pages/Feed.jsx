import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar, Users, Star, ArrowRight, Globe, Shield, Clock, Menu, X } from 'lucide-react';

export default function TravelBookingLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('flights');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const destinations = [
    {
      name: 'Santorini',
      country: 'Greece',
      price: '$899',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&h=600&fit=crop',
      rating: 4.9
    },
    {
      name: 'Bali',
      country: 'Indonesia',
      price: '$749',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop',
      rating: 4.8
    },
    {
      name: 'Dubai',
      country: 'UAE',
      price: '$1,299',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop',
      rating: 4.9
    },
    {
      name: 'Maldives',
      country: 'Indian Ocean',
      price: '$1,499',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop',
      rating: 5.0
    }
  ];

  const features = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Coverage',
      description: 'Access to 500+ destinations worldwide'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure Booking',
      description: 'Your data protected with 256-bit encryption'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer assistance'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-xl' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2 animate-[fadeIn_0.6s_ease-out]">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-rose-500 rounded-xl flex items-center justify-center transform rotate-12">
                <MapPin className="w-6 h-6 text-white -rotate-12" />
              </div>
              <span className="text-2xl font-black bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
                WanderWings
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 animate-[fadeIn_0.8s_ease-out]">
              <a href="#destinations" className="text-gray-700 hover:text-orange-600 font-semibold transition-colors">Destinations</a>
              <a href="#features" className="text-gray-700 hover:text-orange-600 font-semibold transition-colors">Features</a>
              <a href="#deals" className="text-gray-700 hover:text-orange-600 font-semibold transition-colors">Deals</a>
              <button className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Sign In
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-700 hover:text-orange-600 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 animate-[slideDown_0.3s_ease-out]">
            <div className="px-4 py-4 space-y-3">
              <a href="#destinations" className="block py-2 text-gray-700 hover:text-orange-600 font-semibold">Destinations</a>
              <a href="#features" className="block py-2 text-gray-700 hover:text-orange-600 font-semibold">Features</a>
              <a href="#deals" className="block py-2 text-gray-700 hover:text-orange-600 font-semibold">Deals</a>
              <button className="w-full px-6 py-2.5 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full font-bold">
                Sign In
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-300/30 rounded-full blur-3xl animate-[float_6s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-300/30 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite_1s]"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-amber-300/20 rounded-full blur-3xl animate-[float_7s_ease-in-out_infinite_2s]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-tight animate-[fadeInUp_0.8s_ease-out]">
              Your Journey Begins
              <br />
              <span className="bg-gradient-to-r from-orange-600 via-rose-600 to-pink-600 bg-clip-text text-transparent">
                With WanderWings
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto font-medium animate-[fadeInUp_1s_ease-out]">
              Discover extraordinary destinations, unbeatable prices, and memories that last forever.
              Adventure awaits at every corner of the globe.
            </p>

            {/* Search Bar */}
            <div className="max-w-5xl mx-auto mt-12 animate-[fadeInUp_1.2s_ease-out]">
              <div className="bg-white rounded-3xl shadow-2xl p-4 sm:p-6">
                {/* Tabs */}
                <div className="flex space-x-4 mb-6 border-b border-gray-200">
                  {['flights', 'hotels', 'packages'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`pb-3 px-4 font-bold capitalize transition-all ${
                        activeTab === tab
                          ? 'text-orange-600 border-b-4 border-orange-600'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Search Form */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="From where?"
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none font-semibold transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Where to?"
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none font-semibold transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="date"
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none font-semibold transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <select className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-orange-500 focus:outline-none font-semibold appearance-none transition-colors">
                      <option>1 Traveler</option>
                      <option>2 Travelers</option>
                      <option>3+ Travelers</option>
                    </select>
                  </div>
                </div>

                <button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-rose-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-2">
                  <Search className="w-6 h-6" />
                  <span>Search Trips</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section id="destinations" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              Trending <span className="bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">Destinations</span>
            </h2>
            <p className="text-xl text-gray-600 font-medium">Explore the world's most sought-after getaways</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, index) => (
              <div
                key={dest.name}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-[fadeInUp_0.6s_ease-out]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-bold text-sm">{dest.rating}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-gray-900 mb-1">{dest.name}</h3>
                  <p className="text-gray-600 font-semibold mb-4">{dest.country}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 font-semibold">Starting from</p>
                      <p className="text-3xl font-black bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
                        {dest.price}
                      </p>
                    </div>
                    <button className="w-12 h-12 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all duration-300">
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
              Why Choose <span className="bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">WanderWings</span>
            </h2>
            <p className="text-xl text-gray-600 font-medium">Experience travel booking redefined</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-[fadeInUp_0.6s_ease-out]"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 font-semibold text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-rose-600 to-pink-600"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite_2s]"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl sm:text-2xl text-white/90 font-medium mb-10">
            Join millions of travelers who trust WanderWings for unforgettable journeys
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-4 bg-white text-orange-600 rounded-full font-black text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Start Exploring
            </button>
            <button className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-full font-black text-lg hover:bg-white hover:text-orange-600 transition-all duration-300">
              View All Deals
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-rose-500 rounded-xl flex items-center justify-center transform rotate-12">
                  <MapPin className="w-6 h-6 text-white -rotate-12" />
                </div>
                <span className="text-2xl font-black">WanderWings</span>
              </div>
              <p className="text-gray-400 font-medium">Making travel dreams come true since 2020</p>
            </div>
            <div>
              <h4 className="font-black text-lg mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 font-semibold">
                <li><a href="#" className="hover:text-orange-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-lg mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400 font-semibold">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Travel Guides</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-lg mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 font-semibold">
                <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-orange-400 transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 font-semibold">
            <p>&copy; 2026 WanderWings. All rights reserved. Made with ❤️ for travelers.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
}