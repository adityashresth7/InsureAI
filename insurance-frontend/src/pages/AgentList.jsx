import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  CircularProgress,
  Box,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const AgentList = () => {
  const [agents, setAgents] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [date, setDate] = useState(null);
  const [timeSlot, setTimeSlot] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user?.token) return;

    setLoading(true);
    axios
      .get("http://localhost:8080/agent/all", {
        headers: { Authorization: `Bearer ${user.token}` },
      })
      .then((res) => setAgents(res.data))
      .catch(() => toast.error("Failed to load agents"))
      .finally(() => setLoading(false));
  }, [user]);

  const handleOpen = (agent) => {
    setSelectedAgent(agent);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setDate(null);
    setTimeSlot("");
    setReason("");
  };

  const handleBook = async () => {
    if (!date || !timeSlot || !reason) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8080/appointments/book",
        {
          agentId: selectedAgent.id,
          date: date.format("YYYY-MM-DD"),
          timeSlot,
          reason,
        },
        {
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );

      toast.success("Appointment booked successfully!");
      handleClose();
    } catch {
      toast.error("Failed to book appointment!");
    }
  };

  const timeSlots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 1:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM",
  ];

  if (loading) {
    return (
      <Box textAlign="center" mt={6}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        background: "linear-gradient(to bottom right, #e3f2fd, #bbdefb)",
        minHeight: "100vh",
        p: { xs: 2, md: 5 },
      }}
    >
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight="bold"
        mb={4}
        sx={{ color: "#0d47a1" }}
      >
        Available Agents 👨‍💼
      </Typography>

      {/* ✅ Agent Cards Grid */}
      <Grid
        container
        spacing={3}
        justifyContent="center"
        alignItems="stretch"
        sx={{ mb: 5 }}
      >
        {agents.map((agent) => (
          <Grid item key={agent.id} xs={12} sm={6} md={4} lg={3}>
            <Card
              sx={{
                width: "100%",
                height: "100%",
                borderRadius: 3,
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                transition: "0.3s",
                "&:hover": { transform: "translateY(-6px)" },
                backgroundColor: "#fff",
              }}
            >
              <CardContent sx={{ textAlign: "center", p: 3 }}>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{ color: "#0d47a1" }}
                >
                  {agent.name}
                </Typography>
                <Typography color="text.secondary" mb={1}>
                  {agent.specialization}
                </Typography>
                <Typography
                  fontWeight={500}
                  sx={{
                    color: agent.availability === "Available" ? "green" : "red",
                  }}
                >
                  {agent.availability}
                </Typography>

                <Button
                  sx={{
                    mt: 2,
                    textTransform: "none",
                    fontWeight: 500,
                    borderRadius: 2,
                  }}
                  fullWidth
                  variant="contained"
                  onClick={() => handleOpen(agent)}
                >
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ✅ Booking Modal */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{ fontWeight: "bold" }}>
          Book Appointment with {selectedAgent?.name}
        </DialogTitle>
        <DialogContent sx={{ mt: 1 }}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Select Date"
              value={date}
              onChange={(newDate) => setDate(newDate)}
              sx={{ width: "100%", mb: 2 }}
            />
          </LocalizationProvider>

          <TextField
            select
            label="Select Time Slot"
            fullWidth
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            sx={{ mb: 2 }}
          >
            {timeSlots.map((slot) => (
              <MenuItem key={slot} value={slot}>
                {slot}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Reason for Appointment"
            multiline
            rows={3}
            fullWidth
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} color="error">
            Cancel
          </Button>
          <Button variant="contained" onClick={handleBook}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AgentList;
