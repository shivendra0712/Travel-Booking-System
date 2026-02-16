import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import toast from "react-hot-toast";


// CREATE BOOKING
export const createBooking = createAsyncThunk(
  "booking/create",
  async (data, thunkAPI) => {
    try {
      const res = await api.post("/bookings", data);
      toast.success("Booking successful");
      return res.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Booking failed";

      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);


// GET MY BOOKINGS
export const fetchMyBookings = createAsyncThunk(
  "booking/my",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/bookings/my");
      return res.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to load bookings";

      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);
