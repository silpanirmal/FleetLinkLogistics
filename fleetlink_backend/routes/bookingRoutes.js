import express from "express";
import Booking from "../models/Booking.js";
import Vehicle from "../models/Vehicle.js";

const router = express.Router();
const getRideDuration = (from, to) => Math.abs(parseInt(to) - parseInt(from)) % 24 || 1;


router.get("/", async (req, res) => {
    const bookings = await Booking.find().populate("vehicleId");
    res.json(bookings);
});


router.post("/", async (req, res) => {
    try {

        const { vehicleId, fromPincode, toPincode, startTime, customerId } = req.body;
        const vehicle = await Vehicle.findById(vehicleId);
        if (!vehicle) return res.status(404).json({ msg: "Vehicle not found" });

        const duration = getRideDuration(fromPincode, toPincode);
        const endTime = new Date(new Date(startTime).getTime() + duration * 3600000);

        const conflict = await Booking.findOne({
            vehicleId,
            $or: [{ startTime: { $lt: endTime }, endTime: { $gt: startTime } }]
        });
        if (conflict) return res.status(409).json({ msg: "Vehicle already booked" });

        const booking = new Booking({
            vehicleId, fromPincode, toPincode, startTime, endTime,
            customerId
        });

        await booking.save();

        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }

});


router.delete("/:id", async (req, res) => {    
    try {
        await Booking.findByIdAndDelete(req.params.id);
        res.json({ msg: "Booking cancelled" });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

export default router;