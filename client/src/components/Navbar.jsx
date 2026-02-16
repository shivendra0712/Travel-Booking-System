import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);

  return (
    <nav>
      {user?.role === "buyer" && (
        <>
          <Link to="/buyer">Home</Link>
          <Link to="/buyer/bookings">My Bookings</Link>
        </>
      )}

      {user?.role === "supplier" && (
        <>
          <Link to="/supplier">Dashboard</Link>
          <Link to="/supplier/add-service">Add Service</Link>
        </>
      )}

      {user?.role === "admin" && (
        <Link to="/admin"></Link>
      )}
    </nav>
  );
}
