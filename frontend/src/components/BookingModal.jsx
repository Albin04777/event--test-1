import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Search, User, Menu, X, ChevronRight, Star, TrendingUp, Download, CreditCard, Check, Filter } from 'lucide-react';


const BookingModal = ({ showBookingModal, setShowBookingModal, selectedEvent, bookingStep, setBookingStep, selectedTickets, setSelectedTickets, bookings, setBookings, setCurrentView }) => {
  if (!showBookingModal || !selectedEvent) return null;

  const handleBooking = () => {
    const newBooking = {
      id: Date.now(),
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      eventDate: selectedEvent.date,
      eventTime: selectedEvent.time,
      venue: selectedEvent.venue,
      tickets: selectedTickets,
      totalPrice: selectedEvent.price * selectedTickets,
      bookingDate: new Date().toISOString(),
      status: 'confirmed'
    };
    setBookings([...bookings, newBooking]);
    setShowBookingModal(false);
    setBookingStep(1);
    setSelectedTickets(1);
    setCurrentView('dashboard');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold">Book Tickets</h2>
          <button onClick={() => setShowBookingModal(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {bookingStep === 1 && (
            <div>
              <h3 className="font-bold text-lg mb-4">Select Tickets</h3>
              <div className="bg-gray-50 p-4 rounded-xl mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">{selectedEvent.title}</span>
                  <span className="text-blue-600 font-bold">${selectedEvent.price}</span>
                </div>
                <div className="text-sm text-gray-600">
                  {new Date(selectedEvent.date).toLocaleDateString()} • {selectedEvent.time}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Number of Tickets</label>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setSelectedTickets(Math.max(1, selectedTickets - 1))}
                    className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="text-2xl font-bold w-12 text-center">{selectedTickets}</span>
                  <button 
                    onClick={() => setSelectedTickets(Math.min(10, selectedTickets + 1))}
                    className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl mb-6">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span className="text-blue-600">${selectedEvent.price * selectedTickets}</span>
                </div>
              </div>

              <button 
                onClick={() => setBookingStep(2)}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {bookingStep === 2 && (
            <div>
              <h3 className="font-bold text-lg mb-4">Payment Details</h3>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl mb-6">
                <h4 className="font-semibold mb-3">Order Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Tickets ({selectedTickets}x)</span>
                    <span>${selectedEvent.price * selectedTickets}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service Fee</span>
                    <span>$5</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-blue-600">${selectedEvent.price * selectedTickets + 5}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleBooking}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition flex items-center justify-center gap-2"
              >
                <CreditCard size={20} />
                Confirm Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingModal;