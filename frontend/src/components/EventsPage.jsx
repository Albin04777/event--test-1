import React, { useState, useRef } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  Search,
  User,
  Menu,
  X,
  ChevronRight,
  Star,
  TrendingUp,
  Download,
  CreditCard,
  Check,
  Filter,
} from 'lucide-react';
import EventCard from './EventCard';
import { sampleEvents, categories } from '../data/sampleEvents';

const EventsPage = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  setCurrentView,
  setSelectedEvent,
}) => {
  const [selectedDate, setSelectedDate] = useState('');
  const dateInputRef = useRef(null);

  
  const filteredEvents = sampleEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || event.category === selectedCategory;

    const matchesDate =
      !selectedDate ||
      new Date(event.date).toISOString().split('T')[0] === selectedDate;

    return matchesSearch && matchesCategory && matchesDate;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      <h1 className="text-4xl font-bold mb-8">All Events</h1>

      
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={20} className="text-gray-600" />
          <h3 className="font-semibold text-lg">Filters</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search
            </label>
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
              <button
                type="button"
                onClick={() => dateInputRef.current?.showPicker()}
                className="text-gray-600 mr-2 hover:text-blue-500 transition"
              >
                <Calendar size={18} />
              </button>
              <input
                ref={dateInputRef}
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full outline-none"
              />
            </div>
          </div>

          
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedDate('');
              }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

     
      <div className="mb-4 text-gray-600">
        Found {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            onClick={(e) => {
              setSelectedEvent(e);
              setCurrentView('details');
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default EventsPage;
