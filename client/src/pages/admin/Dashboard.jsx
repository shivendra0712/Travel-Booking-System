import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBookings,
  fetchSuppliers,
  fetchPendingServices,
  approveSupplier,
  approveService
} from "../../store/features/admin/adminThunks";

import {
  Container,
  Typography,
  Grid,
  Paper,
  Button
} from "@mui/material";

export default function AdminDashboard() {

  const dispatch = useDispatch();
  const { bookings, suppliers, services, loading } =
    useSelector(state => state.admin);

  useEffect(() => {
    dispatch(fetchBookings());
    dispatch(fetchSuppliers());
    dispatch(fetchPendingServices());
  }, []);

  return (
    <Container>

      <Typography variant="h4" mb={3}>
        Admin Dashboard
      </Typography>

      {/* SUPPLIERS */}
      <Paper sx={{ p:2, mb:3 }}>
        <Typography variant="h6">Pending Suppliers</Typography>

        {suppliers.map(s => (
          <Grid key={s._id} container justifyContent="space-between">
            <p>{s.name}</p>
            <Button
              variant="contained"
              onClick={() => dispatch(approveSupplier(s._id))}
            >
              Approve
            </Button>
          </Grid>
        ))}
      </Paper>

      {/* SERVICES */}
      <Paper sx={{ p:2, mb:3 }}>
        <Typography variant="h6">Pending Services</Typography>

        {services.map(s => (
          <Grid key={s._id} container justifyContent="space-between">
            <p>{s.title}</p>
            <Button
              variant="contained"
              onClick={() => dispatch(approveService(s._id))}
            >
              Approve
            </Button>
          </Grid>
        ))}
      </Paper>

      {/* BOOKINGS */}
      <Paper sx={{ p:2 }}>
        <Typography variant="h6">All Bookings</Typography>

        {bookings.map(b => (
          <div key={b._id}>
            {b.service?.title} - {b.buyer?.name}
          </div>
        ))}
      </Paper>

    </Container>
  );
}
