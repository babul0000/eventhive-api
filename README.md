# EventHive – Event & Ticket Booking Platform

EventHive is an event and ticket booking platform where users can create accounts, explore events, and book tickets. Organizers can manage their events.

## Live Deployment URL

- **Live Backend:** `https://eventhive-api-ugo6.onrender.com`

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Go to the project directory:

```bash
cd EventHive
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory and add the required environment variables.

5. Run the project:

```bash
npm run dev
```

6. Build and start the project:

```bash
npm run build
npm start
```

## Environment Variables

Create a `.env.example` file with the following variables:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

## API Documentation

**Base URL:** `YOUR_DEPLOYED_BACKEND_URL/api/v1`

### Authentication

| Method | Endpoint       | Description         |
| ------ | -------------- | ------------------- |
| POST   | `/auth/signup` | Register a new user |
| POST   | `/auth/login`  | Login user          |

### Events

| Method | Endpoint      | Description                       |
| ------ | ------------- | --------------------------------- |
| POST   | `/events`     | Create an event (Organizer)       |
| GET    | `/events`     | Get all events                    |
| GET    | `/events/:id` | Get a single event                |
| PATCH  | `/events/:id` | Update an event (Owner Organizer) |
| DELETE | `/events/:id` | Delete an event (Owner Organizer) |

### Bookings

| Method | Endpoint               | Description        |
| ------ | ---------------------- | ------------------ |
| POST   | `/bookings`            | Book event tickets |
| GET    | `/bookings`            | Get my bookings    |
| PATCH  | `/bookings/:id/cancel` | Cancel a booking   |

**Authentication:** Protected endpoints require a JWT token in the Authorization header.

## Interview Video

- **Video Link:** `YOUR_PUBLIC_INTERVIEW_VIDEO_URL`
