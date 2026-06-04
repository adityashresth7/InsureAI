import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Typography
} from "@mui/material";
import api from "../api/axiosConfig";
import toast from "react-hot-toast";

const BookAppointmentModal = ({ open, handleClose, agentId }) => {
  const [form, setForm] = useState({
    date: "",
    timeSlot: "",
    reason: "",
  });

  const timeSlots = [
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "1:00 PM - 2:00 PM",
    "2:00 PM - 3:00 PM",
    "4:00 PM - 5:00 PM",
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.post(
        `/appointments/book?agentId=${agentId}&date=${form.date}&timeSlot=${form.timeSlot}&reason=${form.reason}`
      );
      toast.success("Appointment booked successfully!");
      handleClose();
    } catch (err) {
      toast.error("Booking failed. Try again.");
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <DialogTitle>Book Appointment</DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Choose a date, time slot, and reason for booking.
        </Typography>

        <TextField
          fullWidth
          type="date"
          name="date"
          label="Select Date"
          InputLabelProps={{ shrink: true }}
          onChange={handleChange}
          sx={{ mb: 2 }}
        />

        <TextField
          select
          fullWidth
          label="Select Time Slot"
          name="timeSlot"
          value={form.timeSlot}
          onChange={handleChange}
          sx={{ mb: 2 }}
        >
          {timeSlots.map((slot) => (
            <MenuItem key={slot} value={slot}>
              {slot}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          multiline
          rows={3}
          label="Reason"
          name="reason"
          onChange={handleChange}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} color="secondary">
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default BookAppointmentModal;
