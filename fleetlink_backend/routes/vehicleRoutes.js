import express from "express";
import Vehicle from "../models/Vehicle.js";
import Booking from "../models/Booking.js";

const router = express.Router();

const getRideDuration = (from, to) => Math.abs(parseInt(to) - parseInt(from)) % 24 || 1;


router.post("/", async (req, res) => {
    try {
        const { name, capacityKg, tyres } = req.body;
        if (!name || !capacityKg || !tyres) return res.status(400).json({ msg: "Missing fields" });
        const vehicle = new Vehicle({ name, capacityKg, tyres });
        await vehicle.save();
        res.status(201).json(vehicle);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});


router.get("/available", async (req, res) => {
    try {
        const { capacityRequired, fromPincode, toPincode, startTime } = req.query;
        const duration = getRideDuration(fromPincode, toPincode);
        const endTime = new Date(new Date(startTime).getTime() + duration * 3600000);

        const vehicles = await Vehicle.find({ capacityKg: { $gte: capacityRequired } });
        const available = [];
        for (let v of vehicles) {

            const conflict = await Booking.findOne({
                vehicleId: v._id,
                $or: [{ startTime: { $lt: endTime }, endTime: { $gt: startTime } }]
            });
            if (!conflict) available.push({ ...v._doc, estimatedRideDurationHours: duration });
        }
        res.json(available);
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

export default router;