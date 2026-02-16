import { Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import TravelBookingFeed from "../pages/Feed";

export default function UnauthRoutes() {
  return (
    <>
      <Route path="/" element={<TravelBookingFeed />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </>
  );
}
