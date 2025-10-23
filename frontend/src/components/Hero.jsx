import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

const Hero = ({ searchQuery, setSearchQuery, setCurrentView }) => {
  
  const slides = [
    {
      id: 1,
      title: 'Live Music Concerts',
      desc: 'Experience the thrill of live performances around you.',
      image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1400&q=80',
    },
    {
      id: 2,
      title: 'Tech Conferences 2025',
      desc: 'Meet innovators and discover what’s next in technology.',
      image: 'https://images.pexels.com/photos/5759215/pexels-photo-5759215.jpeg',
    },
    {
      id: 3,
      title: 'Sports & Adventures',
      desc: 'Catch the adrenaline rush in upcoming matches and events.',
      image: 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1400&q=80',
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
      ))}

      
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Discover Amazing Events
        </h1>
        <p className="text-lg md:text-2xl mb-8 text-gray-200">
          Book tickets to concerts, festivals, sports & more
        </p>

        <div className="w-full max-w-3xl bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-2">
          <div className="flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-lg px-4 py-3">
              <Search className="text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search events, artists, venues..."
                className="flex-1 bg-transparent outline-none text-gray-800"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={() => setCurrentView('events')}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition"
            >
              Search Events
            </button>
          </div>
        </div>
      </div>

      
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? 'bg-white' : 'bg-gray-400/70'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Hero;
