import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import TravelBookingFeed from "../pages/Feed";
import ProtectedRoute from "../components/ProtectedRoute";

// Buyer
import BuyerHome from "../pages/buyer/Home";
import MyBookings from "../pages/buyer/MyBookings";
import ServiceDetails from "../pages/buyer/ServiceDetails";

// Supplier
import SupplierDashboard from "../pages/supplier/Dashboard";
import AddService from "../pages/supplier/AddService";

// Admin
import AdminDashboard from "../pages/admin/Dashboard";

export default function AppRoutes() {
  return (
    <Routes>
      {/* UNAUTH ROUTES */}
      <Route path="/" element={<TravelBookingFeed />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* BUYER */}
      <Route element={<ProtectedRoute roles={["buyer"]} />}>
        <Route path="/buyer" element={<BuyerHome />} />
        <Route path="/buyer/bookings" element={<MyBookings />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
      </Route>

      {/* SUPPLIER */}
      <Route element={<ProtectedRoute roles={["supplier"]} />}>
        <Route path="/supplier" element={<SupplierDashboard />} />
        <Route path="/supplier/add-service" element={<AddService />} />
      </Route>

      {/* ADMIN */}
      <Route element={<ProtectedRoute roles={["admin"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
}
