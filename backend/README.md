# Event Booking Backend

A Node.js/Express backend for an event booking system with MongoDB.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Set up environment variables in `.env`:
   ```
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

3. Seed the database with sample events:
   ```
   npm run seed
   ```

4. Start the server:
   ```
   npm start
   ```

## API Endpoints

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create new event

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Bookings
- `POST /api/bookings` - Create booking (requires auth)
- `GET /api/bookings` - Get user's bookings (requires auth)

## Testing in Postman

1. Register a user: `POST /api/users/register`
   Body: `{ "name": "John Doe", "email": "john@example.com", "password": "password123" }`

2. Login: `POST /api/users/login`
   Body: `{ "email": "john@example.com", "password": "password123" }`
   Copy the token from response.

3. Get events: `GET /api/events`

4. Create booking: `POST /api/bookings`
   Headers: `Authorization: Bearer <token>`
   Body: `{ "eventId": "<event_id>", "tickets": 2 }`

5. Get bookings: `GET /api/bookings`
   Headers: `Authorization: Bearer <token>`
