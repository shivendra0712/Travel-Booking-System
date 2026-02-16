import { createSlice } from "@reduxjs/toolkit";
import { createBooking, fetchMyBookings } from "./bookingThunks";

const initialState = {
  bookings: [],
  loading: false,
  error: null
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,

  reducers: {},

  extraReducers: (builder) => {

    // CREATE BOOKING
    builder
      .addCase(createBooking.pending, (state) => {
        state.loading = true;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings.push(action.payload);
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // FETCH MY BOOKINGS
    builder
      .addCase(fetchMyBookings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchMyBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  }
});

export default bookingSlice.reducer;
