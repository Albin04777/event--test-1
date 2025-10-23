import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Search, User, Menu, X, ChevronRight, Star, TrendingUp, Download, CreditCard, Check, Filter } from 'lucide-react';
import EventCard from './EventCard';
import { sampleEvents,categories } from '../data/sampleEvents';



const EventDetailsPage = ({ selectedEvent, setCurrentView, userRole, setShowBookingModal, setBookingStep, setSelectedEvent }) => {
  if (!selectedEvent) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button 
        onClick={() => setCurrentView('events')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
      >
        <ChevronRight size={20} className="rotate-180" />
        Back to Events
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <img 
            src={selectedEvent.image} 
            alt={selectedEvent.title}
            className="w-full h-96 object-cover rounded-2xl shadow-lg mb-6"
          />
          
          <h1 className="text-4xl font-bold mb-4">{selectedEvent.title}</h1>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar size={20} className="text-blue-500" />
              <span>{new Date(selectedEvent.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock size={20} className="text-blue-500" />
              <span>{selectedEvent.time}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin size={20} className="text-blue-500" />
              <span>{selectedEvent.venue}, {selectedEvent.location}</span>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl mb-6">
            <h3 className="font-bold text-lg mb-2">About this event</h3>
            <p className="text-gray-700">{selectedEvent.description}</p>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-lg mb-4">Similar Events</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sampleEvents.filter(e => e.category === selectedEvent.category && e.id !== selectedEvent.id).slice(0, 2).map(event => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  onClick={(e) => {
                    setSelectedEvent(e);
                    window.scrollTo(0, 0);
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-24">
            <div className="mb-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">${selectedEvent.price}</div>
              <div className="text-gray-600">per ticket</div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Rating</span>
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">{selectedEvent.rating}/5</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Expected Attendees</span>
                <span className="font-semibold">{selectedEvent.attendees}</span>
              </div>
            </div>

            {userRole ? (
              <button 
                onClick={() => {
                  setShowBookingModal(true);
                  setBookingStep(1);
                }}
                className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-lg transition"
              >
                Book Tickets
              </button>
            ) : (
              <button 
                onClick={() => setCurrentView('login')}
                className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg hover:shadow-lg transition"
              >
                Login to Book
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default EventDetailsPage;
