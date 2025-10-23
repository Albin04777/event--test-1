const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const User = require('../models/User');
const { sendBookingConfirmation } = require('../utils/email');



router.post('/', auth, async (req, res) => {
  const { eventId, tickets } = req.body;

  try {
  
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    
    const totalPrice = event.price * tickets;

    
    const booking = new Booking({
      user: req.user.id,
      event: eventId,
      tickets,
      totalPrice,
    });

    await booking.save();

    
    event.attendees += tickets;
    await event.save();

    
    const user = await User.findById(req.user.id);

    
    try {
      await sendBookingConfirmation(
        user.email,
        'Booking Confirmation',
        `Your booking for ${event.title} has been confirmed!\n\nEvent Details:\n- Event: ${event.title}\n- Date: ${event.date}\n- Time: ${event.time}\n- Venue: ${event.venue}\n- Tickets: ${tickets}\n- Total Price: $${totalPrice}\n\nThank you for booking with us!`,
        `<h1>Booking Confirmed!</h1>
         <p>Dear ${user.name},</p>
         <p>Your booking for <strong>${event.title}</strong> has been confirmed!</p>
         <h3>Event Details:</h3>
         <ul>
           <li><strong>Event:</strong> ${event.title}</li>
           <li><strong>Date:</strong> ${event.date}</li>
           <li><strong>Time:</strong> ${event.time}</li>
           <li><strong>Venue:</strong> ${event.venue}</li>
           <li><strong>Tickets:</strong> ${tickets}</li>
           <li><strong>Total Price:</strong> $${totalPrice}</li>
         </ul>
         <p>Thank you for booking with us!</p>`
      );
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      
    }

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.get('/', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id }).populate('event');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
