import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Search, User, Menu, X, ChevronRight, Star, TrendingUp, Download, CreditCard, Check, Filter } from 'lucide-react';


const Navigation = ({ currentView, setCurrentView, userRole, setUserRole, showMobileMenu, setShowMobileMenu }) => (
  <nav className="sticky top-0 z-50 bg-white shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('home')}>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Calendar className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            EventHub
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => setCurrentView('home')} className="text-gray-700 hover:text-blue-600 font-medium">
            Home
          </button>
          <button onClick={() => setCurrentView('events')} className="text-gray-700 hover:text-blue-600 font-medium">
            Events
          </button>
          {userRole === 'user' && (
            <button onClick={() => setCurrentView('dashboard')} className="text-gray-700 hover:text-blue-600 font-medium">
              My Bookings
            </button>
          )}
          {userRole === 'admin' && (
            <button onClick={() => setCurrentView('admin')} className="text-gray-700 hover:text-blue-600 font-medium">
              Admin
            </button>
          )}
          {!userRole ? (
            <button 
              onClick={() => setCurrentView('login')}
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition"
            >
              Login
            </button>
          ) : (
            <button 
              onClick={() => setUserRole(null)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <User size={18} />
              Logout
            </button>
          )}
        </div>

        <button 
          className="md:hidden"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
        >
          {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {showMobileMenu && (
        <div className="md:hidden py-4 border-t space-y-3">
          <button onClick={() => { setCurrentView('home'); setShowMobileMenu(false); }} className="block w-full text-left px-4 py-2 hover:bg-gray-50">
            Home
          </button>
          <button onClick={() => { setCurrentView('events'); setShowMobileMenu(false); }} className="block w-full text-left px-4 py-2 hover:bg-gray-50">
            Events
          </button>
          {userRole === 'user' && (
            <button onClick={() => { setCurrentView('dashboard'); setShowMobileMenu(false); }} className="block w-full text-left px-4 py-2 hover:bg-gray-50">
              My Bookings
            </button>
          )}
          {userRole === 'admin' && (
            <button onClick={() => { setCurrentView('admin'); setShowMobileMenu(false); }} className="block w-full text-left px-4 py-2 hover:bg-gray-50">
              Admin
            </button>
          )}
          {!userRole ? (
            <button onClick={() => { setCurrentView('login'); setShowMobileMenu(false); }} className="block w-full text-left px-4 py-2 bg-blue-500 text-white rounded-lg">
              Login
            </button>
          ) : (
            <button onClick={() => { setUserRole(null); setShowMobileMenu(false); }} className="block w-full text-left px-4 py-2 border border-gray-300 rounded-lg">
              Logout
            </button>
          )}
        </div>
      )}
    </div>
  </nav>
);
export default Navigation;
