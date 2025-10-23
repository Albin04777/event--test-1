import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Search, User, Menu, X, ChevronRight, Star, TrendingUp, Download, CreditCard, Check, Filter } from 'lucide-react';
import EventCard from "./EventCard";
import { sampleEvents } from '../data/sampleEvents';




const UserDashboard = ({ bookings, setCurrentView, setSelectedEvent }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-gray-400 mb-4">
            <Calendar size={64} className="mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No bookings yet</h3>
          <p className="text-gray-500 mb-6">Start exploring events and book your first ticket!</p>
          <button
            onClick={() => setCurrentView('events')}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
          >
            Browse Events
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map(booking => {
            const event = sampleEvents.find(e => e.id === booking.eventId);
            return (
              <div key={booking.id} className="bg-white rounded-2xl shadow-md p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {event && (
                    <img 
                      src={event.image} 
                      alt={booking.eventTitle}
                      className="w-full md:w-48 h-32 object-cover rounded-xl"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{booking.eventTitle}</h3>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar size={16} className="text-blue-500" />
                            <span>{new Date(booking.eventDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={16} className="text-blue-500" />
                            <span>{booking.eventTime}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin size={16} className="text-blue-500" />
                            <span>{booking.venue}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                        <Check size={16} />
                        {booking.status}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 items-center justify-between pt-4 border-t">
                      <div>
                        <span className="text-gray-600">Tickets: </span>
                        <span className="font-bold">{booking.tickets}</span>
                        <span className="text-gray-400 mx-2">•</span>
                        <span className="text-gray-600">Total: </span>
                        <span className="font-bold text-blue-600">${booking.totalPrice}</span>
                      </div>
                      <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                        <Download size={18} />
                        Download E-Ticket
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {bookings.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Recommended for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleEvents.slice(0, 3).map(event => (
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
      )}
    </div>
  );
};


export default UserDashboard;


