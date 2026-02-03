const Reservation = require("../models/Reservation");

// Create a new reservation
exports.createReservation = async (req, res) => {
    try {
        const { name, phone, guests, date, time } = req.body;

        // --- NEW: OPENING HOURS CHECK ---
        const [hour, minutes] = time.split(':').map(Number);
        
        // Restriction: 10:00 AM (10) to 11:00 PM (23)
        if (hour < 10 || hour >= 23) {
            return res.status(400).json({ 
                message: "Sorry! We are only open from 10:00 AM to 11:00 PM." 
            });
        }
        // --------------------------------

        const MAX_TABLES = 5; 

        // 1. Convert requested time to a number (e.g., "10:10" -> 610 minutes)
        const [reqHours, reqMinutes] = time.split(':').map(Number);
        const requestedTimeInMinutes = reqHours * 60 + reqMinutes;

        // 2. Fetch all bookings for that specific date
        const bookingsOnDate = await Reservation.find({ date });

        // 3. Filter bookings that overlap (within 60 minutes before or after)
        const overlappingBookings = bookingsOnDate.filter(booking => {
            const [bHours, bMinutes] = booking.time.split(':').map(Number);
            const bookingTimeInMinutes = bHours * 60 + bMinutes;
            
            // Check if the difference is less than 60 minutes
            return Math.abs(requestedTimeInMinutes - bookingTimeInMinutes) < 60;
        });

        // 4. Check capacity
        if (overlappingBookings.length >= MAX_TABLES) {
            return res.status(400).json({ 
                message: "Sorry, all tables are occupied during this one-hour window. Please try a later time." 
            });
        }

        const newReservation = new Reservation({ name, phone, guests, date, time });
        await newReservation.save();
        
        res.status(201).json({ message: "Reservation successful!", data: newReservation });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all reservations
exports.getReservations = async (req, res) => {
  try {
    const allReservations = await Reservation.find();
    res.status(200).json(allReservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete a reservation
exports.deleteReservation = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedReservation = await Reservation.findByIdAndDelete(id);

        if (!deletedReservation) {
            return res.status(404).json({ message: "Reservation not found" });
        }

        res.status(200).json({ message: "Reservation deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};