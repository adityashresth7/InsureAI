import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Chip,
  Stack,
  AppBar,
  Toolbar,
  Divider,
  IconButton,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const hideNavbar = () => {
  const navbar = document.querySelector("header, nav, .MuiAppBar-root");
  if (navbar) navbar.style.display = "none";
};
const showNavbar = () => {
  const navbar = document.querySelector("header, nav, .MuiAppBar-root");
  if (navbar) navbar.style.display = "";
};

const FILTERS = [
  { key: "ALL", label: "All" },
  { key: "UPCOMING", label: "Upcoming" },
  { key: "PAST", label: "Past" },
  { key: "EXPIRED", label: "Expired" },
  { key: "PENDING", label: "Pending" },
  { key: "CONFIRMED", label: "Confirmed" },
  { key: "CANCELLED", label: "Cancelled" },
];

const AgentDashboard = () => {
  const { api, user, logout } = useAuth();
  const [agent, setAgent] = useState(null);
  const [availability, setAvailability] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    hideNavbar();
    return () => showNavbar();
  }, []);

  useEffect(() => {
    if (user) fetchAgentData();
    // eslint-disable-next-line
  }, [user]);

  const fetchAgentData = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };
      const [agentRes, appointmentsRes, policiesRes] = await Promise.all([
        api.get("/agent/me", { headers }),
        api.get("/agent/appointments", { headers }),
        api.get("/agent/policies", { headers }),
      ]);
      setAgent(agentRes.data);
      setAvailability(agentRes.data.availability || "");
      setAppointments(appointmentsRes.data || []);
      setPolicies(policiesRes.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load agent data");
    }
  };

  const handleAvailabilityChange = async (value) => {
    try {
      const token = localStorage.getItem("token");
      await api.put(
        `/agent/availability?availability=${encodeURIComponent(value)}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAvailability(value);
      toast.success(`Availability updated to: ${value}`);
    } catch {
      toast.error("Failed to update availability");
    }
  };

  const updateStatus = async (appointmentId, status) => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.put(
        `/agent/appointments/${appointmentId}/status?status=${status}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data);
      fetchAgentData();
    } catch (err) {
      toast.error(err?.response?.data || "Failed to update appointment");
    }
  };

  const handlePolicyDecision = async (policyId, decision) => {
    try {
      const token = localStorage.getItem("token");
      const status = decision === "approve" ? "ACTIVE" : "CANCELLED";
      const res = await api.put(
        `/agent/policies/${policyId}/approve?status=${status}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(res.data || `Policy ${status.toLowerCase()} successfully`);
      fetchAgentData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update policy status");
    }
  };

  const filtered = appointments.filter((a) => {
    const status = typeof a.status === "string" ? a.status : a.status?.name || "";
    const today = new Date().toISOString().slice(0, 10);
    const apptDate = a.appointmentDate ? a.appointmentDate.toString().slice(0, 10) : null;
    switch (filter) {
      case "UPCOMING":
        return status !== "EXPIRED" && status !== "CANCELLED" && apptDate >= today;
      case "PAST":
        return apptDate < today;
      case "EXPIRED":
        return status === "EXPIRED";
      case "PENDING":
      case "CONFIRMED":
      case "CANCELLED":
        return status === filter;
      default:
        return true;
    }
  });

  return (
    <Box sx={{ bgcolor: "#f4f6f8", minHeight: "100vh" }}>
      {/* Header */}
      <AppBar position="static" sx={{ backgroundColor: "#1565c0", mb: 4 }}>
        <Toolbar sx={{ flexWrap: "wrap" }}>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            Agent Dashboard — {agent?.name || user?.username}
          </Typography>
          <Chip
            label={availability || "Unknown"}
            color={availability === "Available" ? "success" : "default"}
            sx={{ fontWeight: "bold", mr: 2 }}
          />
          <IconButton color="inherit" onClick={logout}>
            <LogoutIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 2 }}>
        {/* Availability Section */}
        <Paper
          sx={{
            p: 3,
            mb: 5,
            borderRadius: 3,
            boxShadow: "0px 3px 10px rgba(0,0,0,0.08)",
            background: "linear-gradient(to right, #e3f2fd, #ffffff)",
          }}
        >
          <Typography variant="h6" gutterBottom fontWeight="bold">
            Update Availability
          </Typography>
          <FormControl fullWidth>
            <InputLabel>Set Availability</InputLabel>
            <Select
              value={availability || ""}
              label="Set Availability"
              onChange={(e) => handleAvailabilityChange(e.target.value)}
            >
              <MenuItem value="Available">Available</MenuItem>
              <MenuItem value="Not Available">Not Available</MenuItem>
            </Select>
          </FormControl>
        </Paper>

        {/* Appointments Section */}
        <Box mb={4}>
          <Typography
            variant="h5"
            fontWeight="bold"
            color="primary"
            mb={2}
            sx={{ textAlign: "center" }}
          >
            📅 Manage Appointments
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
            mb={3}
          >
            <FormControl size="small" sx={{ width: { xs: "100%", sm: 200 } }}>
              <InputLabel>Filter</InputLabel>
              <Select
                value={filter}
                label="Filter"
                onChange={(e) => setFilter(e.target.value)}
              >
                {FILTERS.map((f) => (
                  <MenuItem key={f.key} value={f.key}>
                    {f.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button
              variant="contained"
              sx={{ backgroundColor: "#1565c0" }}
              onClick={fetchAgentData}
            >
              Refresh Data
            </Button>
          </Stack>

          <Grid container spacing={2}>
            {filtered.length > 0 ? (
              filtered.map((a) => {
                const status =
                  typeof a.status === "string" ? a.status : a.status?.name || "";
                const isExpired = status === "EXPIRED" || status === "CANCELLED";
                return (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={a.id}>
                    <Card
                      sx={{
                        borderRadius: 3,
                        boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
                        background:
                          status === "EXPIRED" || status === "CANCELLED"
                            ? "#fdecea"
                            : status === "CONFIRMED"
                            ? "#e8f5e9"
                            : status === "PENDING"
                            ? "#fff8e1"
                            : "#ffffff",
                      }}
                    >
                      <CardContent>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                          Appointment #{a.id}
                        </Typography>
                        <Typography variant="body2">
                          Customer: {a.customer?.username || "N/A"}
                        </Typography>
                        <Typography variant="body2">
                          Date: {a.appointmentDate}
                        </Typography>
                        <Typography variant="body2">
                          Time: {a.timeSlot}
                        </Typography>
                        <Typography variant="body2" gutterBottom>
                          Reason: {a.reason}
                        </Typography>
                        <Chip
                          label={status}
                          color={
                            status === "CONFIRMED"
                              ? "success"
                              : status === "CANCELLED" || status === "EXPIRED"
                              ? "default"
                              : "primary"
                          }
                          sx={{ fontWeight: "bold", mt: 1 }}
                        />
                        {!isExpired && (
                          <Box mt={2} display="flex" gap={1} flexWrap="wrap">
                            <Button
                              variant="contained"
                              color="success"
                              size="small"
                              disabled={status === "CONFIRMED"}
                              onClick={() => updateStatus(a.id, "CONFIRMED")}
                            >
                              Confirm
                            </Button>
                            <Button
                              variant="contained"
                              color="error"
                              size="small"
                              disabled={status === "CANCELLED"}
                              onClick={() => updateStatus(a.id, "CANCELLED")}
                            >
                              Cancel
                            </Button>
                            <Button
                              variant="outlined"
                              size="small"
                              disabled={status === "PENDING"}
                              onClick={() => updateStatus(a.id, "PENDING")}
                            >
                              Set Pending
                            </Button>
                          </Box>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })
            ) : (
              <Typography sx={{ ml: 2 }}>No appointments found.</Typography>
            )}
          </Grid>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Policies Section */}
        <Box>
          <Typography
            variant="h5"
            fontWeight="bold"
            color="primary"
            mb={2}
            sx={{ textAlign: "center" }}
          >
            🧾 Customer Policies — Approve or Reject
          </Typography>
          <Grid container spacing={2}>
            {policies.length > 0 ? (
              policies.map((p, i) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
                      background:
                        p.status === "ACTIVE"
                          ? "#e8f5e9"
                          : p.status === "PENDING_AGENT_CONFIRMATION"
                          ? "#fff8e1"
                          : p.status === "CANCELLED"
                          ? "#fdecea"
                          : "#ffffff",
                    }}
                  >
                    <CardContent>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {p.policyName}
                      </Typography>
                      <Typography>Customer: {p.username || "N/A"}</Typography>
                      <Typography>Premium: ₹{p.premiumAmount}</Typography>
                      <Typography>Coverage: ₹{p.coverageAmount}</Typography>
                      <Typography>
                        Status: <strong>{p.status}</strong>
                      </Typography>

                      {p.status === "PENDING_AGENT_CONFIRMATION" && (
                        <Box mt={2} display="flex" gap={1} flexWrap="wrap">
                          <Button
                            variant="contained"
                            color="success"
                            size="small"
                            onClick={() => handlePolicyDecision(p.id, "approve")}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="contained"
                            color="error"
                            size="small"
                            onClick={() => handlePolicyDecision(p.id, "reject")}
                          >
                            Reject
                          </Button>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Typography sx={{ ml: 2 }}>No customer policies linked.</Typography>
            )}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default AgentDashboard;
