import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Box, TextField, Button, Typography } from "@mui/material";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Token from URL
  const token = searchParams.get("token");

  const handleReset = async () => {
    if (!password) {
      toast.error("Please enter a new password");
      return;
    }

    try {
      await axios.post(
        `http://localhost:8080/auth/reset-password?token=${token}&newPassword=${password}`
      );

      toast.success("Password updated successfully!", { duration: 2000 });

      // ⏳ Wait 1 second → then redirect to login
      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      toast.error("Invalid or expired link");
    }
  };

  return (
    <Box maxWidth={400} mx="auto" mt={8}>
      <Typography variant="h5" mb={2}>Reset Password</Typography>

      <TextField
        fullWidth
        type="password"
        label="New Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        margin="normal"
      />

      <Button variant="contained" fullWidth onClick={handleReset}>
        Update Password
      </Button>
    </Box>
  );
}
