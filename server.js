
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();

// 1. Middleware MUST come first
app.use(express.json());
app.use(cors());

// 2. Routes MUST come second
app.get("/test", (req, res) => {
    res.send("Server is working!");
});

const reservationRoutes = require("./routes/reservationRoutes");
app.use("/api/reservations", reservationRoutes);


const messageRoutes = require("./routes/messageRoutes");
app.use("/api/messages", messageRoutes);

// 3. app.listen MUST always be last
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});