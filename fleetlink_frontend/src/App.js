
import { Link, Route, Routes } from "react-router-dom";
import AddVehicle from "./components/AddVehicle";
import SearchAndBook from "./components/SearchAndBook";
import ManageBookings from "./components/ManageBookings";
import "./App.css";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {

  return (
    <>
        <h1>FleetLink Logistics</h1>
        <nav>
          <Link to="/add">Add Vehicle</Link> |{" "}
          <Link to="/search">Search & Book</Link> |{" "}
          <Link to="/bookings">Manage Bookings</Link>
        </nav>

        <Routes>
          <Route path="/add" element={<AddVehicle />} />
          <Route path="/search" element={<SearchAndBook />} />
          <Route path="/bookings" element={<ManageBookings />} />
        </Routes>

        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
    </>
  );
}