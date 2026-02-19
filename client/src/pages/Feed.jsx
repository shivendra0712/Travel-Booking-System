import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Star, ArrowRight, Globe, Shield, Clock, Menu, X } from 'lucide-react';

export default function TravelBookingLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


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
    <div id='home' className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      {/* Navigation */}
      {/* <nav className={`fixed w-full z-50 transition-all duration-500 ${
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
            {/* <div className="hidden md:flex items-center space-x-8 animate-[fadeIn_0.8s_ease-out]">
              <a href="#home" className="text-gray-700 hover:text-orange-600 font-semibold transition-colors">Home</a>
              <a href="#features" className="text-gray-700 hover:text-orange-600 font-semibold transition-colors">Features</a>
              <Link to="/login" className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Sign In
              </Link>
            </div> */}

            {/* Mobile Menu Button */}
            {/* <button 
              className="md:hidden text-gray-700 hover:text-orange-600 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div> */}

        {/* Mobile Menu */}
        {/* {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 animate-[slideDown_0.3s_ease-out]">
            <div className="px-4 py-4 space-y-3">
              <a href="#home" className="block py-2 text-gray-700 hover:text-orange-600 font-semibold">Home</a>
              <a href="#features" className="block py-2 text-gray-700 hover:text-orange-600 font-semibold">Features</a>
              <Link to="/login" className="block w-full px-6 py-2.5 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-full font-bold text-center">
                Sign In
              </Link>
            </div>
          </div>
        )}
      </nav> */} 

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
