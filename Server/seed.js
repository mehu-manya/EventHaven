const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Event = require('./models/Event');
const Booking = require('./models/Bookings');

dotenv.config();

const users = [
    { name: 'Admin User', email: 'admin@eventhaven.test', password: 'password123', role: 'admin' },
    { name: 'Demo User', email: 'user@eventhaven.test', password: 'password123', role: 'user' },
    { name: 'Alice Smith', email: 'alice@eventhaven.test', password: 'password123', role: 'user' },
    { name: 'Bob Johnson', email: 'bob@eventhaven.test', password: 'password123', role: 'user' },
    { name: 'Charlie Dave', email: 'charlie@eventhaven.test', password: 'password123', role: 'user' },
    { name: 'Diana Prince', email: 'diana@eventhaven.test', password: 'password123', role: 'user' },
    { name: 'Ethan Hunt', email: 'ethan@eventhaven.test', password: 'password123', role: 'user' },
    { name: 'Fiona Gallagher', email: 'fiona@eventhaven.test', password: 'password123', role: 'user' },
    { name: 'George Miller', email: 'george@eventhaven.test', password: 'password123', role: 'user' },
    { name: 'Hannah Montana', email: 'hannah@eventhaven.test', password: 'password123', role: 'user' }
];

const daysFromNow = (days) => new Date(Date.now() + days * 24 * 60 * 60 * 1000);

const events = [
    {
        title: 'React & Node.js Developer Retreat',
        description: 'Join us for a 3-day deep dive into modern full-stack web development. Perfect for developers looking to take their skills to the next level.',
        date: daysFromNow(10),
        location: 'Silicon Valley Innovation Center, CA',
        category: 'Technology',
        totalSeats: 200,
        ticketPrice: 0,
        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Neon Nights EDM Festival',
        description: 'Experience an unforgettable night of EDM, techno, and dazzling light shows with top DJs from around the globe.',
        date: daysFromNow(20),
        location: 'Grand Arena, New York',
        category: 'Music',
        totalSeats: 500,
        ticketPrice: 1500,
        imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Global Leaders Business Summit',
        description: 'A premium gathering of CEOs, founders, and investors discussing the future of global commerce and AI integration.',
        date: daysFromNow(15),
        location: 'The Ritz-Carlton, London',
        category: 'Business',
        totalSeats: 150,
        ticketPrice: 5000,
        imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Modern Art Expo',
        description: 'Discover breathtaking contemporary and modern art from emerging and established artists.',
        date: daysFromNow(5),
        location: 'Downtown Art Museum',
        category: 'Art',
        totalSeats: 300,
        ticketPrice: 200,
        imageUrl: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Startup Pitch Competition',
        description: 'Watch startups pitch for seed funding and meet entrepreneurs, founders, and investors.',
        date: daysFromNow(30),
        location: 'Convention Center, Miami',
        category: 'Business',
        totalSeats: 250,
        ticketPrice: 100,
        imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Cloud Computing Architecture Seminar',
        description: 'A technical seminar on scalable cloud solutions, multi-region routing, and serverless computing.',
        date: daysFromNow(12),
        location: 'Tech Hub, Seattle',
        category: 'Technology',
        totalSeats: 100,
        ticketPrice: 600,
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Farm-to-Table Food Festival',
        description: 'Taste seasonal dishes from local chefs and meet the farmers who grow the ingredients.',
        date: daysFromNow(18),
        location: 'Golden Gate Park, San Francisco',
        category: 'Food',
        totalSeats: 350,
        ticketPrice: 450,
        imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Sunrise Yoga by the Beach',
        description: 'Start the day with a guided, beginner-friendly yoga session beside the ocean.',
        date: daysFromNow(8),
        location: 'Santa Monica Beach, Los Angeles',
        category: 'Wellness',
        totalSeats: 80,
        ticketPrice: 250,
        imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Indie Film Screening and Q&A',
        description: 'Watch an award-winning independent film followed by a conversation with its creators.',
        date: daysFromNow(22),
        location: 'The Music Box Theatre, Chicago',
        category: 'Film',
        totalSeats: 120,
        ticketPrice: 350,
        imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'City Marathon and Fun Run',
        description: 'Choose a 5K or 10K route through the city and support local community programs.',
        date: daysFromNow(35),
        location: 'Central Park, New York',
        category: 'Sports',
        totalSeats: 1000,
        ticketPrice: 500,
        imageUrl: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Photography Walk: Street Stories',
        description: 'Explore the city with a local photographer and learn practical street photography techniques.',
        date: daysFromNow(16),
        location: 'French Quarter, New Orleans',
        category: 'Art',
        totalSeats: 40,
        ticketPrice: 300,
        imageUrl: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&q=80&w=800'
    },
    {
        title: 'Community Garden Workshop',
        description: 'Learn the basics of urban gardening, composting, and growing herbs in small spaces.',
        date: daysFromNow(25),
        location: 'Austin Community Garden, Texas',
        category: 'Education',
        totalSeats: 70,
        ticketPrice: 150,
        imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=800'
    }
];

async function seedDatabase() {
    if (!process.env.MONGODB_URI) {
        throw new Error('Set MONGODB_URI in Server/.env before running the seed script.');
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connection open.');

    // This seed is a full reset: existing users, events, and bookings are removed.
    await Promise.all([User.deleteMany({}), Event.deleteMany({}), Booking.deleteMany({})]);

    const hashedUsers = await Promise.all(users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
        isVerified: true
    })));
    const createdUsers = await User.insertMany(hashedUsers);
    const adminUser = createdUsers.find((user) => user.role === 'admin');
    const normalUsers = createdUsers.filter((user) => user.role === 'user');

    const createdEvents = await Event.insertMany(events.map((event) => ({
        ...event,
        availableSeats: event.totalSeats,
        createdBy: adminUser._id
    })));

    const bookings = [];
    for (const event of createdEvents) {
        const shuffledUsers = [...normalUsers].sort(() => Math.random() - 0.5);
        const selectedUsers = shuffledUsers.slice(0, Math.floor(Math.random() * 4) + 3);

        for (const user of selectedUsers) {
            const status = ['pending', 'confirmed', 'cancelled'][Math.floor(Math.random() * 3)];
            const paymentStatus = status === 'confirmed' && (event.ticketPrice === 0 || Math.random() > 0.1)
                ? 'paid'
                : 'non_paid';

            bookings.push({
                userId: user._id,
                eventId: event._id,
                status,
                paymentStatus,
                amount: event.ticketPrice
            });

            if (status === 'confirmed') {
                event.availableSeats -= 1;
            }
        }
        await event.save();
    }

    await Booking.insertMany(bookings);
    console.log(`Created ${createdUsers.length} users, ${createdEvents.length} events, and ${bookings.length} bookings.`);
    console.log('Login for all seeded users with password: password123');
    console.log('Admin: admin@eventhaven.test | Demo user: user@eventhaven.test');
}

seedDatabase()
    .catch((error) => {
        console.error('Error seeding data:', error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
