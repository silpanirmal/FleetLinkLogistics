import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import vehicleRoutes from "./routes/vehicleRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/vehicles", vehicleRoutes);
app.use("/api/bookings", bookingRoutes);

mongoose.connect(process.env.MONGO_URI)
.then(() =>{
console.log("✅ MongoDB connected");
app.listen(process.env.PORT, () =>
console.log(`�� Server running on port ${process.env.PORT}`)
);
})
.catch((err) => console.error(err));