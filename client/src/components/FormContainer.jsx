import { Container, Paper } from "@mui/material";

export default function FormContainer({ children }) {
  return (
    <Container maxWidth="sm">
      <Paper sx={{ p: 4, mt: 6 }}>
        {children}
      </Paper>
    </Container>
  );
}
