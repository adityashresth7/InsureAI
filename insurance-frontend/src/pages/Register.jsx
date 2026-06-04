import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Paper,
  Typography,
  Box,
} from "@mui/material";
import toast from "react-hot-toast";
import api from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const res = await api.post("/auth/register", form);
      toast.success("Registration successful! Verify your email.");
      navigate("/verify-email-info");
    } catch (err) {
      toast.error("Registration failed");
    }
  };

  return (
    <Container
      maxWidth="xs"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Paper sx={{ p: 4, width: "100%", borderRadius: 3 }}>
        <Typography variant="h4" fontWeight="bold" textAlign="center">
          Register
        </Typography>

        <TextField
          fullWidth
          label="Username"
          name="username"
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          fullWidth
          label="Email"
          name="email"
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          name="password"
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          fullWidth
          label="Phone"
          name="phone"
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          fullWidth
          label="Address"
          name="address"
          margin="normal"
          onChange={handleChange}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 3 }}
          onClick={handleSubmit}
        >
          Register
        </Button>
      </Paper>
    </Container>
  );
};

export default Register;
