import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchServices } from "../../store/features/services/serviceThunks";
import { Link } from "react-router-dom";

import {
  Container,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  CircularProgress
} from "@mui/material";

export default function BuyerHome() {

  const dispatch = useDispatch();
  const { services, loading, error } =
    useSelector((state) => state.services);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  return (
    <Container>

      <Typography variant="h4" mb={3}>
        Available Services
      </Typography>

      {/* Loader */}
      {loading && (
        <CircularProgress />
      )}

      {/* Error */}
      {error && (
        <Typography color="error">
          {error}
        </Typography>
      )}

      {/* Services */}
      <Grid container spacing={3}>
        {services.map((service) => (
          <Grid item xs={12} sm={6} md={4} key={service._id}>

            <Card>

              <CardContent>
                <Typography variant="h6">
                  {service.title}
                </Typography>

                <Typography>
                  ₹ {service.price}
                </Typography>
              </CardContent>

              <CardActions>
                <Button
                  component={Link}
                  to={`/service/${service._id}`}
                  variant="contained"
                  size="small"
                >
                  View
                </Button>
              </CardActions>

            </Card>

          </Grid>
        ))}
      </Grid>

    </Container>
  );
}
