import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { registerUser } from "../../store/features/auth/authThunks";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  MenuItem
} from "@mui/material";

export default function Register() {

  const dispatch = useDispatch();
  const { loading } = useSelector(state => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 8 }}>

        <Typography variant="h5" mb={3}>
          Register
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Name */}
          <TextField
            fullWidth
            label="Name"
            margin="normal"
            {...register("name", {
              required: "Name is required"
            })}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          {/* Email */}
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email"
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          {/* Password */}
          <TextField
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Min 6 characters"
              }
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          {/* Role */}
          <TextField
            select
            fullWidth
            label="Register As"
            margin="normal"
            defaultValue="buyer"
            {...register("role")}
          >
            <MenuItem value="buyer">Buyer</MenuItem>
            <MenuItem value="supplier">Supplier</MenuItem>
          </TextField>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : "Register"}
          </Button>

        </form>

      </Paper>
    </Container>
  );
}
