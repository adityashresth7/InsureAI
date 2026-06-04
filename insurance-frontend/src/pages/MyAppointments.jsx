import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  CircularProgress,
  Divider,
} from "@mui/material";
import { CalendarMonth, AccessTime } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const MyAppointments = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.token) return;
    fetchAppointments();
  }, [user]);

  const fetchAppointments = () => {
    axios
      .get("http://localhost:8080/appointments/my", {
        headers: { Authorization: `Bearer ${user.token}` },
      })
      .then((res) => setAppointments(res.data))
      .catch(() => toast.error("Failed to load appointments"))
      .finally(() => setLoading(false));
  };

  const handleCancel = async (id) => {
    try {
      await axios.put(`http://localhost:8080/appointments/cancel/${id}`, null, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      toast.success("Appointment cancelled successfully!");
      fetchAppointments();
    } catch (err) {
      toast.error("Failed to cancel appointment!");
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  const counts = {
    SCHEDULED: appointments.filter((a) => a.status === "SCHEDULED").length,
    COMPLETED: appointments.filter((a) => a.status === "COMPLETED").length,
    CANCELLED: appointments.filter((a) => a.status === "CANCELLED").length,
  };

  return (
    <Box
      sx={{
        p: 4,
        background: "linear-gradient(180deg, #f4f8fb, #ffffff)",
        minHeight: "100vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 4,
          alignItems: "center",
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          My Appointments 📋
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate("/agents")}
          sx={{
            borderRadius: 2,
            background: "#1565c0",
            "&:hover": { background: "#0d47a1" },
          }}
        >
          + Book New Appointment
        </Button>
      </Box>

      {/* Summary Stats */}
      <Grid container spacing={3} mb={4}>
        {Object.entries(counts).map(([status, num]) => (
          <Grid item xs={12} sm={4} key={status}>
            <Card
              sx={{
                p: 2,
                borderRadius: 3,
                textAlign: "center",
                boxShadow: 3,
                background:
                  status === "SCHEDULED"
                    ? "#e3f2fd"
                    : status === "COMPLETED"
                    ? "#e8f5e9"
                    : "#fdecea",
              }}
            >
              <Typography variant="h5" fontWeight="bold">
                {num}
              </Typography>
              <Typography color="text.secondary">{status}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Appointment Cards */}
      <Grid container spacing={3}>
        {appointments.length === 0 ? (
          <Typography
            textAlign="center"
            color="text.secondary"
            sx={{ width: "100%" }}
          >
            No appointments yet.
          </Typography>
        ) : (
          appointments.map((a) => {
            const agent = a.agent || {};
            return (
              <Grid item xs={12} sm={6} md={4} key={a.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: 4,
                    background:
                      a.status === "CANCELLED"
                        ? "#fdecea"
                        : a.status === "COMPLETED"
                        ? "#e8f5e9"
                        : "#ffffff",
                    transition: "transform 0.2s",
                    "&:hover": { transform: "scale(1.02)" },
                  }}
                >
                  <CardContent sx={{ pb: 2 }}>
                    <Box display="flex" alignItems="center" mb={2}>
                      <Avatar
                        sx={{
                          mr: 2,
                          bgcolor: "#1976d2",
                          fontWeight: "bold",
                        }}
                      >
                        {agent.name ? agent.name.charAt(0) : "A"}
                      </Avatar>
                      <Box ml={2}>
                        <Typography variant="h6" fontWeight="bold">
                          {agent.name || "Agent N/A"}
                        </Typography>
                        <Typography color="text.secondary" fontSize={14}>
                          {agent.specialization || "General Insurance"}
                        </Typography>
                        <Chip
                          label={`ID: ${a.id}`}
                          size="small"
                          sx={{
                            mt: 1,
                            fontSize: "0.75rem",
                            background: "#e0e0e0",
                          }}
                        />
                      </Box>
                    </Box>
                    <Divider sx={{ my: 2 }} />
                    <Box display="flex" alignItems="center" mb={1}>
                      <CalendarMonth sx={{ mr: 1, color: "text.secondary" }} />
                      <Typography>
                        {new Date(a.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </Typography>
                    </Box>

                    <Box display="flex" alignItems="center" mb={1}>
                      <AccessTime sx={{ mr: 1, color: "primary.main" }} />
                      <Typography>{a.timeSlot}</Typography>
                    </Box>

                    <Typography mb={1} color="text.secondary">
                      {a.reason}
                    </Typography>

                    <Box
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                      mt={2}
                    >
                      <Chip
                        label={a.status}
                        color={
                          a.status === "SCHEDULED"
                            ? "primary"
                            : a.status === "COMPLETED"
                            ? "success"
                            : "error"
                        }
                        sx={{ fontWeight: "bold" }}
                      />
                      {a.status === "SCHEDULED" && (
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          onClick={() => handleCancel(a.id)}
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            ml: 1,
                            fontWeight: "bold",
                          }}
                        >
                          Cancel
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })
        )}
      </Grid>
    </Box>
  );
};

export default MyAppointments;
