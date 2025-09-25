

import { useState } from "react";
import { toast } from "react-toastify";
import API_BASE from "../lib/apiBase";

export default function SearchAndBook() {
  const [form, setForm] = useState({
    capacityRequired: "",
    fromPincode: "",
    toPincode: "",
    startTime: "",
  });
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  const search = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/vehicles/available?capacityRequired=${form.capacityRequired}&fromPincode=${form.fromPincode}&toPincode=${form.toPincode}&startTime=${form.startTime}`
      );

      if (res.ok) {
        const data = await res.json();
        setVehicles(data);

        if (data.length === 0) {
          toast.info("No vehicles available");
        }
      } else {
        toast.error("Error fetching vehicles");
      }
    } catch {
      toast.error(" Server error");
    } finally {
      setLoading(false);
    }
  };

  const book = async (vehicleId) => {
    setBookingLoading(true);
    try {
      const res = await fetch(`${API_BASE}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, vehicleId, customerId: "demoUser" }),
      });

      if (res.ok) {
        toast.success(" Booking successful!");
        setVehicles((prev) => prev.filter((v) => v._id !== vehicleId));
      } else {
        toast.error("Booking failed");
      }
    } catch {
      toast.error("Server error");
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="search-container">
      <h2>Search &amp; Book Vehicle</h2>
      <form onSubmit={search} className="search-form">
        <input
          placeholder="Capacity required (kg)"
          type="number"
          value={form.capacityRequired}
          onChange={(e) => setForm({ ...form, capacityRequired: e.target.value })}
        />

        <input
          placeholder="From Pincode"
          value={form.fromPincode}
          onChange={(e) => setForm({ ...form, fromPincode: e.target.value })}
        />

        <input
          placeholder="To Pincode"
          value={form.toPincode}
          onChange={(e) => setForm({ ...form, toPincode: e.target.value })}
        />
        <input
          type="datetime-local"
          value={form.startTime}
          min={new Date().toISOString().slice(0, 16)}
          onChange={(e) => setForm({ ...form, startTime: e.target.value })}
        />
        
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      <ul className="vehicle-list">
        {vehicles.map((v) => (
          <li key={v._id} className="vehicle-card">
            <h3>{v.name}</h3>
            <p>
              Capacity: {v.capacityKg}kg | Tyres: {v.tyres}
            </p>
            <p>Duration: {v.estimatedRideDurationHours}h</p>
            <button
              className="btn"
              onClick={() => book(v._id)}
              disabled={bookingLoading}
            >
              {bookingLoading ? "Booking..." : "Book"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}   