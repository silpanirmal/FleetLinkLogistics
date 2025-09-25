
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import API_BASE from "../lib/apiBase";

export default function ManageBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [popupLoading, setPopupLoading] = useState(false);

    const load = async () => {
        try {
            const res = await axios.get(`${API_BASE}/bookings`);
            setBookings(res.data);
        } catch (err) {
            toast.error("Error loading bookings: " + err.message);
        }
    };

    const cancel = async (id, fromPopup = false) => {
        if (fromPopup) setPopupLoading(true);
        else setLoading(true);

        try {
            await axios.delete(`${API_BASE}/bookings/${id}`);
            toast.success(" Booking cancelled");
            load();
            if (fromPopup) setSelectedBooking(null);
        } catch (err) {
            toast.error(
                " Cancel failed: " + (err.response?.data?.msg || err.message)
            );
        } finally {
            if (fromPopup) setPopupLoading(false);
            else setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <div className="bookings-container">
            <h2>Manage Bookings</h2>

            <ul className="booking-list">
                {bookings.map((b) => (
                    <li key={b._id} className="booking-card">
                        <div className="booking-info">
                            <h3>{b.vehicleId?.name || "Unknown Vehicle"}</h3>
                            <p>
                                <strong>From:</strong> {b.fromPincode} → <strong>To:</strong>{" "}
                                {b.toPincode}
                            </p>
                            <p>
                                <strong>Start:</strong> {new Date(b.startTime).toLocaleString()}
                            </p>
                        </div>
                        <button onClick={() => setSelectedBooking(b)}>View Details</button>
                    </li>
                ))}
            </ul>

            {selectedBooking && (
                <div className="popup-overlay">
                    <div className="popup-content">
                        <h3>Booking Details</h3>
                        <p>
                            <strong>Booking ID:</strong> {selectedBooking._id}
                        </p>
                        <p>
                            <strong>Vehicle:</strong>{" "}
                            {selectedBooking.vehicleId?.name || "Unknown Vehicle"}
                        </p>
                        <p>
                            <strong>Capacity:</strong> {selectedBooking.vehicleId?.capacityKg}kg
                        </p>
                        <p>
                            <strong>Tyres:</strong> {selectedBooking.vehicleId?.tyres}
                        </p>
                        <p>
                            <strong>From:</strong> {selectedBooking.fromPincode} → <strong>To:</strong>{" "}
                            {selectedBooking.toPincode}
                        </p>
                        <p>
                            <strong>Start:</strong>{" "}
                            {new Date(selectedBooking.startTime).toLocaleString()}
                        </p>

                        <div className="popup-buttons">
                            <button
                                onClick={() => cancel(selectedBooking._id, true)}
                                disabled={popupLoading}
                            >
                                {popupLoading ? "Cancelling..." : "Cancel Booking"}
                            </button>
                            <button onClick={() => setSelectedBooking(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}