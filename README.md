# EventHaven – Full-Stack Event Booking Platform

A MERN-based event management and booking platform that enables users to discover events, request bookings, and track their booking status, while providing administrators with tools to manage events and booking requests.

## Overview

EventHaven brings event discovery and booking management into one platform. Users can explore available events, register securely, verify their identity through email OTP, and submit booking requests.

Administrators can create and manage events, review booking requests, confirm bookings, and manage payment status. The platform uses role-based access control to separate user and administrative operations.

## Key Features

### User Features
- User registration and login.
- Secure authentication using JWT and bcrypt.
- Email OTP verification.
- Browse events and view detailed event information.
- Submit booking requests after OTP verification.
- View personal booking history and booking status.
- Cancel booking requests.

### Admin Features
- Protected administrator access.
- Create, update, and delete events.
- View and manage booking requests.
- Confirm bookings and update payment status.
- Manage event seat availability.

### Booking Management
- OTP-based booking verification.
- Pending booking workflow.
- Admin-controlled booking confirmation.
- Seat availability management.
- Email notifications for booking-related activities.

### Event Management
- Create free and paid events.
- Manage event descriptions, dates, locations, categories, and ticket prices.
- Track total and available seats.

## System Architecture

EventHaven follows a client-server architecture:

- **Frontend:** React application for user and admin interactions.
- **Backend:** Node.js and Express.js REST API.
- **Database:** MongoDB for persistent data storage.
- **Authentication:** JWT-based authentication and role-based authorization.
- **Email Service:** OTP and booking notification delivery.

## Booking Workflow

The booking process involves three main stages:

1. **OTP Verification:** The user requests an OTP, which is generated and sent to their registered email address.
2. **Booking Request:** The user submits the event ID and OTP. The backend validates the request and creates a booking.
3. **Admin Confirmation:** The administrator reviews the booking, confirms it, and updates the relevant booking and seat information.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Email | Nodemailer, SMTP |
| API Testing | Postman |
| Version Control | Git, GitHub |

## Project Structure

```text
EventHaven/
│
├── Client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── Server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB database (local or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/mehu-manya/EventHaven.git
cd EventHaven
```

### 2. Install dependencies

```bash
npm run install:all
```


### 3. Configure environment variables

Create a .env file inside the Server directory:

```bash
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_gmail_address
EMAIL_PASS=your_gmail_app_password
```

Note: Use a Gmail App Password for email authentication. Never upload your .env file to GitHub.

### 4. Run the application

From the project root:

```bash
npm run dev
```

The application starts the frontend and backend development servers concurrently.


## Future Enhancements

- Online payment gateway integration.
- Advanced event search and filtering.
- Improved booking analytics.
- Enhanced seat reservation and concurrency handling.
- Production deployment and monitoring.

## Author

**Mehu Manya**

- GitHub: [mehu-manya](https://github.com/mehu-manya)
- LinkedIn: [Mehu Manya](https://www.linkedin.com/in/mehu-manya-724b89284/)

---

*EventHaven — Discover. Book. Experience.*