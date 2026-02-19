// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   fetchBookings,
//   fetchSuppliers,
//   fetchPendingServices,
//   approveSupplier,
//   approveService
// } from "../../store/features/admin/adminThunks";

// import {
//   Container,
//   Typography,
//   Grid,
//   Paper,
//   Button
// } from "@mui/material";

// export default function AdminDashboard() {

//   const dispatch = useDispatch();
//   const { bookings, suppliers, services, loading } =
//     useSelector(state => state.admin);

//   useEffect(() => {
//     dispatch(fetchBookings());
//     dispatch(fetchSuppliers());
//     dispatch(fetchPendingServices());
//   }, []);

//   return (
//     <Container>

//       <Typography variant="h4" mb={3}>
//         Admin Dashboard
//       </Typography>

//       {/* SUPPLIERS */}
//       <Paper sx={{ p:2, mb:3 }}>
//         <Typography variant="h6">Pending Suppliers</Typography>

//         {suppliers.map(s => (
//           <Grid key={s._id} container justifyContent="space-between">
//             <p>{s.name}</p>
//             <Button
//               variant="contained"
//               onClick={() => dispatch(approveSupplier(s._id))}
//             >
//               Approve
//             </Button>
//           </Grid>
//         ))}
//       </Paper>

//       {/* SERVICES */}
//       <Paper sx={{ p:2, mb:3 }}>
//         <Typography variant="h6">Pending Services</Typography>

//         {services.map(s => (
//           <Grid key={s._id} container justifyContent="space-between">
//             <p>{s.title}</p>
//             <Button
//               variant="contained"
//               onClick={() => dispatch(approveService(s._id))}
//             >
//               Approve
//             </Button>
//           </Grid>
//         ))}
//       </Paper>

//       {/* BOOKINGS */}
//       <Paper sx={{ p:2 }}>
//         <Typography variant="h6">All Bookings</Typography>

//         {bookings.map(b => (
//           <div key={b._id}>
//             {b.service?.title} - {b.buyer?.name}
//           </div>
//         ))}
//       </Paper>

//     </Container>
//   );
// }



import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBookings,
  fetchSuppliers,
  fetchPendingServices,
  approveSupplier,
  approveService
} from "../../store/features/admin/adminThunks";

export default function AdminDashboard() {

  const dispatch = useDispatch();

  const {
    bookings = [],
    suppliers = [],
    services = [],
    loading
  } = useSelector(state => state.admin);

  useEffect(() => {
    dispatch(fetchBookings());
    dispatch(fetchSuppliers());
    dispatch(fetchPendingServices());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl font-semibold animate-pulse">
          Loading Dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Admin Dashboard
        </h1>
        <p className="text-gray-500">
          Manage suppliers, services and bookings
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Pending Suppliers */}
        <div className="bg-white rounded-xl shadow-sm border p-5">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">
              Pending Suppliers
            </h2>

            <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded">
              {suppliers.length}
            </span>
          </div>

          <div className="space-y-3">

            {suppliers.length === 0 && (
              <div className="text-gray-400 text-sm">
                No pending suppliers
              </div>
            )}

            {suppliers.map(s => (
              <div
                key={s._id}
                className="flex items-center justify-between border rounded-lg p-3 hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {s.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {s.email}
                  </p>
                </div>

                <button
                  onClick={() => dispatch(approveSupplier(s._id))}
                  className="
                    bg-green-600
                    hover:bg-green-700
                    text-white
                    px-4
                    py-1.5
                    rounded-lg
                    text-sm
                    font-medium
                    transition
                    shadow-sm
                  "
                >
                  Approve
                </button>

              </div>
            ))}

          </div>
        </div>

        {/* Pending Services */}
        <div className="bg-white rounded-xl shadow-sm border p-5">

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">
              Pending Services
            </h2>

            <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded">
              {services.length}
            </span>
          </div>

          <div className="space-y-3">

            {services.length === 0 && (
              <div className="text-gray-400 text-sm">
                No pending services
              </div>
            )}

            {services.map(s => (
              <div
                key={s._id}
                className="flex items-center justify-between border rounded-lg p-3 hover:bg-gray-50 transition"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {s.title}
                  </p>

                  <p className="text-sm text-gray-500">
                    ₹ {s.price}
                  </p>
                </div>

                <button
                  onClick={() => dispatch(approveService(s._id))}
                  className="
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    px-4
                    py-1.5
                    rounded-lg
                    text-sm
                    font-medium
                    transition
                    shadow-sm
                  "
                >
                  Approve
                </button>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Bookings Section */}
      <div className="bg-white rounded-xl shadow-sm border p-5 mt-6">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-700">
            All Bookings
          </h2>

          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">
            {bookings.length}
          </span>
        </div>

        <div className="overflow-x-auto">

          {bookings.length === 0 ? (
            <div className="text-gray-400 text-sm">
              No bookings found
            </div>
          ) : (

            <table className="w-full text-sm">

              <thead>
                <tr className="text-left border-b text-gray-600">
                  <th className="py-2">Service</th>
                  <th className="py-2">Customer</th>
                </tr>
              </thead>

              <tbody>

                {bookings.map(b => (
                  <tr
                    key={b._id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="py-2">
                      {b.service?.title}
                    </td>

                    <td className="py-2">
                      {b.buyer?.name}
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </div>
  );
}