import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  const booking = await Booking.create({
    ...req.body,
    customerId: req.user.id,
  });

  res.json(booking);
};

export const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({
    $or: [
      { customerId: req.user.id },
      { providerId: req.user.id },
    ],
  });

  res.json(bookings);
};
