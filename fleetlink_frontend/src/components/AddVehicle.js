
import { useState } from "react";
import { toast } from "react-toastify";
import API_BASE from "../lib/apiBase";
export default function AddVehicle() {

    const [form, setForm] = useState({ name: "", capacityKg: "", tyres: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_BASE}/vehicles`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (res.ok) {
                toast.success("Vehicle added successfully!");
                setForm({ name: "", capacityKg: "", tyres: "" });
            } else {
                toast.error("Error adding vehicle");
            }

        } catch {
            toast.error("Server error");
        }

    };

    return (
        <div className="container">
            <h2>Add Vehicle</h2>
            <form onSubmit={handleSubmit} className="form">

                <input
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input
                    type="number"
                    placeholder="Capacity (KG)"
                    value={form.capacityKg}
                    onChange={(e) => setForm({ ...form, capacityKg: e.target.value })}
                />

                <input
                    type="number"
                    placeholder="Tyres"
                    value={form.tyres}
                    onChange={(e) => setForm({ ...form, tyres: e.target.value })}
                />

                <button type="submit">Add Vehicle</button>
            </form>
        </div>

    );

}

