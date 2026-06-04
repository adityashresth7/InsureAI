import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  Box,
  Chip,
} from "@mui/material";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const MyPolicies = () => {
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.token) return;

    axios
      .get("http://localhost:8080/user-policies/my", {
        headers: { Authorization: `Bearer ${user.token}` },
      })
      .then((res) => setPolicies(res.data))
      .catch(() => toast.error("Failed to load your policies"))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading)
    return (
      <Box textAlign="center" mt={8}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box
      sx={{
        p: { xs: 2, md: 5 },
        background: "linear-gradient(to bottom right, #f5f9ff, #ffffff)",
        minHeight: "100vh",
      }}
    >
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight="bold"
        mb={5}
        color="#1565c0"
      >
        My Purchased Policies 💼
      </Typography>

      {policies.length === 0 ? (
        <Typography textAlign="center" color="text.secondary" mt={5}>
          You haven’t purchased any policies yet.
        </Typography>
      ) : (
        <Grid
          container
          spacing={3}
          justifyContent="center"
          alignItems="stretch"
        >
          {policies.map((p) => (
            <Grid item key={p.id} xs={12} sm={6} md={4} lg={3}>
              <Card
                sx={{
                  height: "100%",
                  width: "100%",
                  borderRadius: 3,
                  boxShadow: "0 6px 12px rgba(0,0,0,0.08)",
                  transition: "0.3s ease",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <CardContent>
                  {/* Policy Name */}
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ color: "#1565c0", textAlign: "center" }}
                  >
                    {p.policyName}
                  </Typography>

                  {/* Policy Type */}
                  <Box textAlign="center" mt={1} mb={2}>
                    <Chip
                      label={p.policyType}
                      color="primary"
                      size="small"
                      sx={{
                        fontWeight: "bold",
                        backgroundColor: "#1976d2",
                        color: "white",
                      }}
                    />
                  </Box>

                  {/* Policy Details */}
                  <Typography fontSize={14} mb={0.5}>
                    <strong>Policy ID:</strong> {p.policyId}
                  </Typography>
                  <Typography fontSize={14} mb={0.5}>
                    <strong>Purchased On:</strong> {p.purchaseDate}
                  </Typography>
                  <Typography fontSize={14} mb={0.5}>
                    💰 <strong>Premium:</strong> ₹{p.premiumAmount}
                  </Typography>
                  <Typography fontSize={14} mb={0.5}>
                    💼 <strong>Coverage:</strong> ₹{p.coverageAmount}
                  </Typography>
                  <Typography fontSize={14} mb={0.5}>
                    ⏳ <strong>Duration:</strong> {p.durationInYears} years
                  </Typography>
                  <Typography
                    fontSize={14}
                    fontWeight="bold"
                    color="green"
                    mt={1}
                  >
                    Status: {p.status}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default MyPolicies;
