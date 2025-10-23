const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');

dotenv.config();

const sampleEvents = [
  {
    title: "Summer Music Festival 2025",
    category: "Music",
    date: "2025-07-15",
    time: "18:00",
    venue: "Central Park Arena",
    location: "New York, NY",
    price: 89,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop",
    rating: 4.8,
    attendees: 2500,
    description: "Join us for an unforgettable evening of live music featuring top artists from around the world.",
    trending: true
  },
  {
    title: "Tech Innovation Summit",
    category: "Technology",
    date: "2025-08-20",
    time: "09:00",
    venue: "Convention Center",
    location: "San Francisco, CA",
    price: 299,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop",
    rating: 4.9,
    attendees: 1500,
    description: "Discover the latest in AI, blockchain, and cloud computing from industry leaders.",
    trending: true
  },
  {
    title: "Food & Wine Experience",
    category: "Food",
    date: "2025-06-10",
    time: "17:00",
    venue: "Riverside Gardens",
    location: "Chicago, IL",
    price: 75,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop",
    rating: 4.7,
    attendees: 800,
    description: "Savor exquisite dishes and fine wines from renowned chefs and sommeliers.",
    trending: false
  },
  {
    title: "Marathon Championship",
    category: "Sports",
    date: "2025-09-05",
    time: "06:00",
    venue: "City Streets",
    location: "Boston, MA",
    price: 45,
    image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&h=600&fit=crop",
    rating: 4.6,
    attendees: 5000,
    description: "Participate in or watch the most prestigious marathon of the year.",
    trending: false
  },
  {
    title: "Art Gallery Opening",
    category: "Art",
    date: "2025-07-01",
    time: "19:00",
    venue: "Modern Art Museum",
    location: "Los Angeles, CA",
    price: 25,
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&h=600&fit=crop",
    rating: 4.5,
    attendees: 300,
    description: "Exclusive preview of contemporary art from emerging artists worldwide.",
    trending: false
  },
  {
    title: "Comedy Night Special",
    category: "Entertainment",
    date: "2025-06-25",
    time: "20:00",
    venue: "Laugh Factory",
    location: "Miami, FL",
    price: 55,
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800&h=600&fit=crop",
    rating: 4.9,
    attendees: 400,
    description: "An evening of laughter with top comedians from across the country.",
    trending: true
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Clear existing events
    await Event.deleteMany({});

    // Insert sample events
    await Event.insertMany(sampleEvents);

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedDB();
