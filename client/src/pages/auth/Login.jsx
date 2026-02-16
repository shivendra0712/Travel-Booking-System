import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../store/features/auth/authThunks";
import { useForm } from "react-hook-form";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress
} from "@mui/material";

export default function Login() {

  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    dispatch(loginUser(data));
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 8 }}>

        <Typography variant="h5" mb={3}>
          Login
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Email Field */}
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email format"
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          {/* Password Field */}
          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Minimum 6 characters"
              }
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Login"}
          </Button>

        </form>

      </Paper>
    </Container>
  );
}
