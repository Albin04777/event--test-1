import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Search, User, Menu, X, ChevronRight, Star, TrendingUp, Download, CreditCard, Check, Filter } from 'lucide-react';


const EventCard = ({ event, onClick }) => (
  <div 
    onClick={() => onClick(event)}
    className="bg-white rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden group"
  >
    <div className="relative h-48 overflow-hidden">
      <img 
        src={event.image} 
        alt={event.title}
        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
      />
      {event.trending && (
        <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
          <TrendingUp size={14} />
          Trending
        </div>
      )}
      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold text-gray-800">
        {event.category}
      </div>
    </div>
    <div className="p-5">
      <h3 className="font-bold text-lg mb-2 line-clamp-1">{event.title}</h3>
      <div className="space-y-2 text-sm text-gray-600 mb-4">
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-blue-500" />
          <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-blue-500" />
          <span className="line-clamp-1">{event.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Star size={16} className="text-yellow-500 fill-yellow-500" />
          <span>{event.rating} ({event.attendees} attendees)</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-2xl font-bold text-blue-600">${event.price}</span>
          <span className="text-gray-500 text-sm ml-1">per ticket</span>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition flex items-center gap-1">
          Book <ChevronRight size={16} />
        </button>
      </div>
    </div>
  </div>
);

export default EventCard;