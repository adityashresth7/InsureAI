import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Box, Typography, CircularProgress, Button } from "@mui/material";
import toast from "react-hot-toast";
import api from "../api/axiosConfig";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      toast.error("Invalid verification link");
      navigate("/login");
      return;
    }

    api
      .post(`/auth/verify-email?token=${token}`)
      .then(() => {
        toast.success("Email verified successfully!");
      })
      .catch(() => {
        toast.error("Verification failed or token expired");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token, navigate]);

  return (
    <Box
      sx={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        p: 3,
      }}
    >
      {loading ? (
        <CircularProgress size={50} />
      ) : (
        <Box>
          <Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>
            Email Verified 🎉
          </Typography>

          <Typography sx={{ mb: 3 }}>
            Your email has been successfully verified.  
            You can now log in and continue using your account.
          </Typography>

          <Button
            variant="contained"
            onClick={() => navigate("/login")}
            sx={{ borderRadius: 2 }}
          >
            Go to Login
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default VerifyEmail;
