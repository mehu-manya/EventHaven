const Booking = require("../models/Bookings.js");
const OTP = require('../models/OTP');
const Event = require('../models/Event');
const {sendOTPEmail, sendBookingEmail }= require('../utils/email');

const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();

}
exports.sendBookingOTP = async (req, res) => {
    const otp = generateOTP();
    await OTP.findOneAndDelete({email: req.user.email, action: 'event_booking'});
    await OTP.create({email: req.user.email, otp: otp, action: 'event_booking'});
    await sendOTPEmail(req.user.email, otp, 'event_booking');
    res.json({message: 'OTP sent to email'});

}

exports.bookEvent = async (req, res) => {
    const {eventId,otp} = req.body;

    const otpRecord = await OTP.findOne({email: req.user.email,otp, action:'event_booking'});

    if(!otpRecord) {
        return res.status(400).json({error: 'Invalid or expired OTP'});
    }

    const event = await Event.findById(eventId);
    if(!event) {
        return res.status(404).json({error: 'Event not found'});
    }

    if(event.availableSeats <= 0) {
        return res.status(400).json({error: 'no seats available'});
    }

    const existingBooking = await Booking.findOne({userId: req.user._id, eventId});
    if(existingBooking) {
        return res.status(400).json({error: 'You have already booked this event'});
    }

    const booking = await Booking.create({
        userId: req.user._id,
        eventId,
        status: 'pending',
        paymentStatus: 'non_paid',
        amount: event.ticketPrice
    });

    await OTP.deleteMany({email: req.user.email, action: 'event_booking'});
    res.status(201).json({message: 'Booking created. Please check your email for Booking Details'});

}
exports.confirmBooking = async (req, res) => {
    const paymentStatus = req.body.paymentStatus;
    if(!['paid', 'non_paid'].includes(paymentStatus)) {
        return res.status(400).json({error: 'Invalid payment status'});
    }
    const booking = await Booking.findById(req.params.id)
        .populate('eventId')
        .populate('userId', 'name email');
    if(!booking) {
        return res.status(404).json({error: 'Booking not found'});
    }

    if(booking.status === 'confirmed') {
        return res.status(400).json({error: 'Booking is already confirmed'});
    }

    const event = booking.eventId;
    if(!event) {
        return res.status(404).json({error: 'The event for this booking no longer exists'});
    }
    if(event.availableSeats <= 0) {
        return res.status(400).json({error: 'No seats available'});
    }

    booking.status = 'confirmed';
    if(paymentStatus){
        booking.paymentStatus = paymentStatus;
    }
    await booking.save();
    event.availableSeats -= 1;
    await event.save();
    await sendBookingEmail(booking.userId.email, booking.userId.name, event.title);

    res.json({message: 'Booking confirmed'});
}


exports.getMyBookings = async (req, res) => {
    const filter = req.user.role === 'admin' ? {} : {userId: req.user._id};
    const bookings = await Booking.find(filter)
        .populate('userId', 'name email')
        .populate('eventId');
    res.json(bookings);
}
exports.cancelBooking = async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if(!booking) {
        return res.status(404).json({error: 'Booking not found'});
    }

    if(req.user.role !== 'admin' && booking.userId.toString() !== req.user._id.toString()){
        return res.status(403).json({error: 'Unauthorized'});
    }
    const wasConfirmed = booking.status === 'confirmed';

    if(wasConfirmed) {
        const event = await Event.findById(booking.eventId);
        if(event) {
            event.availableSeats +=1;
            await event.save();
        }
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({message: 'Booking cancelled'});
}
