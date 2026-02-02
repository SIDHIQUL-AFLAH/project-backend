const Reservation = require("../models/Reservation");

// Create a new reservation
exports.createReservation = async (req, res) => {
  try {
    const { name, phone, guests, date, time } = req.body;
    
    // 1. DEFINE CAPACITY: How many tables do you have?
    const MAX_TABLES = 5; 

    // 2. COUNT BOOKINGS: Check how many people booked this slot
    const existingBookingsCount = await Reservation.countDocuments({ date, time });

    // 3. THE CHECK: Is the restaurant full?
    if (existingBookingsCount >= MAX_TABLES) {
      return res.status(400).json({ 
        message: "Sorry! We are fully booked for this time." 
      });
    }

    // 4. SAVE RESERVATION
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