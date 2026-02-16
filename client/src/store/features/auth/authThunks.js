import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import toast from "react-hot-toast";


// LOGIN
export const loginUser = createAsyncThunk(
  "auth/login",
  async (data, thunkAPI) => {
    try {
      const res = await api.post("/auth/login", data);
      toast.success("Login successful");
      return res.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Login failed";

      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);


// REGISTER
export const registerUser = createAsyncThunk(
  "auth/register",
  async (data, thunkAPI) => {
    try {
      const res = await api.post("/auth/register", data);
      toast.success("Registration successful");
      return res.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Registration failed";

      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

// GET CURRENT USER
export const fetchCurrentUser = createAsyncThunk(
  "auth/me",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/auth/me");
      return res.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to fetch user";

      return thunkAPI.rejectWithValue(message);
    }
  }
);


// LOGOUT
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, thunkAPI) => {
    try {
      const res = await api.post("/auth/logout");
       toast.success("User Logout successful");
      return res.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Logout failed";
      return thunkAPI.rejectWithValue(message);
    }
  }
);
