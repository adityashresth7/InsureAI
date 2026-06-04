import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import toast, { Toaster } from "react-hot-toast";
import api from "../api/axiosConfig";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

// ✅ Decode JWT safely
const decodeToken = (token) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.username || !form.password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const res = await api.post("/auth/login", form);
      const token = res.data.token;

      if (!token) {
        toast.error("Invalid server response");
        return;
      }

      // Save token
      login(token);

      const decoded = decodeToken(token);
      const roles =
        decoded?.role || decoded?.roles || decoded?.authorities || [];

      toast.success("Login successful!", { duration: 1000 });

      setTimeout(() => {
        const roleList = Array.isArray(roles) ? roles : [roles];
        if (roleList.includes("ROLE_ADMIN")) navigate("/admin");
        else if (roleList.includes("ROLE_AGENT")) navigate("/agent-dashboard");
        else navigate("/agents");
      }, 1200);
    } catch (err) {
      toast.error("Invalid credentials");
    }
  };

  return (
    <Container
      maxWidth="xs"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(to right, #e0f7fa, #e3f2fd)",
      }}
    >
      <Toaster position="top-center" reverseOrder={false} />
      <Paper
        elevation={6}
        sx={{
          p: 4,
          borderRadius: 3,
          width: "100%",
          textAlign: "center",
          backdropFilter: "blur(5px)",
        }}
      >
        <Typography
          variant="h4"
          sx={{ mb: 3, fontWeight: "bold", color: "#1976d2" }}
        >
          Welcome Back 👋
        </Typography>
        <Typography variant="body2" sx={{ mb: 3, color: "#555" }}>
          Login to continue to <b>InsurAI</b>
        </Typography>

        <TextField
          fullWidth
          margin="normal"
          label="Username"
          name="username"
          value={form.username}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonOutlineIcon color="primary" />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={form.password}
          onChange={handleChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockOutlinedIcon color="primary" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* ✅ Added Forgot Password */}
        <Typography
          sx={{
            mt: 1,
            textAlign: "right",
            fontSize: "0.9rem",
            cursor: "pointer",
            color: "#1976d2",
            fontWeight: 500,
          }}
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password?
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            sx={{
              py: 1.5,
              fontWeight: "bold",
              borderRadius: 2,
              "&:hover": { backgroundColor: "#115293" },
            }}
            onClick={handleSubmit}
          >
            Login
          </Button>
        </Box>

        <Typography sx={{ mt: 3, fontSize: "0.9rem" }}>
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{ color: "#1976d2", cursor: "pointer", fontWeight: 500 }}
          >
            Register
          </span>
        </Typography>
      </Paper>
    </Container>
  );
};

export default Login;
