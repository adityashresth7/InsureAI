// src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import api from "../api/axiosConfig";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Toolbar,
  AppBar,
  CssBaseline,
  Divider,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Grid,
  Paper,
  CircularProgress,
} from "@mui/material";
import {
  Dashboard,
  People,
  Policy,
  Logout,
  AssignmentInd,
  Edit,
  Delete,
  AddCircle,
  EventNote,
} from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

// Recharts
import {
  PieChart,
  Pie,
  Sector,
  Cell,
  Tooltip as ReTooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const drawerWidth = 240;

const COLORS = ["#1976d2", "#43a047", "#ffa726", "#e53935", "#9e9e9e"];

const AdminDashboard = () => {
  const { logout, user } = useAuth();
  const [selectedMenu, setSelectedMenu] = useState("Dashboard");

  // ✅ Dashboard summary
  const [summary, setSummary] = useState({
    totalAgents: 0,
    totalCustomers: 0,
    totalPolicies: 0,
    totalAppointments: 0,
  });

  // ✅ Data states
  const [agents, setAgents] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);

  // ✅ NEW: policy customers dialog state
  const [policyCustomersOpen, setPolicyCustomersOpen] = useState(false);
  const [policyCustomersData, setPolicyCustomersData] = useState(null);

  // new: today's appointment count + status distribution
  const [appointmentsTodayCount, setAppointmentsTodayCount] = useState(0);
  const [appointmentStatusData, setAppointmentStatusData] = useState([]);

  // loading states
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [loadingAppointments, setLoadingAppointments] = useState(false);
  const [loadingPolicyCustomers, setLoadingPolicyCustomers] = useState(false);

  // ✅ Dialog + Form states
  const [openPolicyDialog, setOpenPolicyDialog] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [policyData, setPolicyData] = useState({
    policyName: "",
    policyType: "",
    coverageAmount: "",
    premiumAmount: "",
    durationInYears: "",
  });

  // ✅ Agent Dialog states
  const [openAgentDialog, setOpenAgentDialog] = useState(false);
  const [agentData, setAgentData] = useState({
    name: "",
    specialization: "",
    availability: "",
    location: "",
  });

  // ✅ NEW: ensure Authorization header is set on this axios instance
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  }, []);

  // (Optional but good) – restrict UI to ADMIN only on frontend
  // (Optional but good) – restrict UI to ADMIN only on frontend
/*useEffect(() => {
  if (!user) return;

  const rolesArray = user.roles || user.authorities || [];
  const hasAdminFromArray =
    Array.isArray(rolesArray) &&
    rolesArray.some(
      (r) =>
        r === "ROLE_ADMIN" ||
        r === "ADMIN" ||
        r?.authority === "ROLE_ADMIN" ||
        r?.authority === "ADMIN"
    );

  const hasAdminSingle =
    user.role === "ADMIN" || user.role === "ROLE_ADMIN";

  const hasAdmin = hasAdminFromArray || hasAdminSingle;

  if (!hasAdmin) {
    toast.error("Access denied. Admin only.");
    logout();
  }
}, [user, logout]);*/


  // ---------- Lifecycle: fetch summary ----------
  useEffect(() => {
    const fetchSummary = async () => {
      setLoadingSummary(true);
      try {
        const res = await api.get("/admin/summary");
        setSummary(res.data || {});
      } catch (err) {
        console.error("fetchSummary error:", err);
        toast.error("Failed to load summary");
      } finally {
        setLoadingSummary(false);
      }
    };
    fetchSummary();
  }, []);

  // ---------- Fetch all entities ----------
  const fetchAgents = async () => {
    try {
      const res = await api.get("/admin/agents");
      setAgents(res.data || []);
    } catch (err) {
      console.error("fetchAgents error:", err);
      toast.error("Failed to load agents");
    }
  };

  const fetchPolicies = async () => {
    try {
      const res = await api.get("/admin/policies");
      setPolicies(res.data || []);
    } catch (err) {
      console.error("fetchPolicies error:", err);
      toast.error("Failed to load policies");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data || []);
    } catch (err) {
      console.error("fetchUsers error:", err);
      toast.error("Failed to load users");
    }
  };

  const fetchAppointments = async () => {
    setLoadingAppointments(true);
    try {
      const res = await api.get("/admin/appointments");
      const list = res.data || [];
      setAppointments(list);

      // compute today's appointment count
      const today = new Date().toISOString().slice(0, 10); // 'YYYY-MM-DD'
      const todayCount = list.filter((a) => {
        const d = a.date
          ? a.date.toString().slice(0, 10)
          : a.appointmentDate
          ? a.appointmentDate.toString().slice(0, 10)
          : null;
        return d === today;
      }).length;
      setAppointmentsTodayCount(todayCount);

      // compute status distribution
      const statusMap = {};
      list.forEach((a) => {
        const status =
          typeof a.status === "string" ? a.status : a.status?.name || "UNKNOWN";
        statusMap[status] = (statusMap[status] || 0) + 1;
      });
      const statusData = Object.keys(statusMap).map((k) => ({
        name: k,
        value: statusMap[k],
      }));
      setAppointmentStatusData(statusData);
    } catch (err) {
      console.error("fetchAppointments error:", err);
      toast.error("Failed to load appointments");
    } finally {
      setLoadingAppointments(false);
    }
  };

  useEffect(() => {
    if (selectedMenu === "Agents") fetchAgents();
    if (selectedMenu === "Policies") fetchPolicies();
    if (selectedMenu === "Users") fetchUsers();
    if (selectedMenu === "Appointments") fetchAppointments();
  }, [selectedMenu]);

  // Also refresh appointments and computed stats when Dashboard loads (so admin sees today's count)
  useEffect(() => {
    // fetch appointments once at mount so dashboard chart / today count show up
    (async () => {
      try {
        await fetchAppointments();
      } catch {
        // handled inside fetchAppointments
      }
    })();
  }, []);

  // ---------- Agent actions ----------
  const handleDeleteAgent = async (id) => {
    if (!window.confirm("Delete this agent?")) return;
    try {
      await api.delete(`/admin/agents/${id}`);
      toast.success("Agent deleted successfully!");
      fetchAgents();
    } catch (err) {
      console.error("deleteAgent error:", err);
      toast.error("Failed to delete agent");
    }
  };

  const handleAgentOpen = () => {
    setAgentData({
      name: "",
      specialization: "",
      availability: "",
      location: "",
    });
    setOpenAgentDialog(true);
  };

  const handleAgentClose = () => setOpenAgentDialog(false);

  const handleSaveAgent = async () => {
    try {
      await api.post("/admin/agents", agentData);
      toast.success("Agent added successfully!");
      handleAgentClose();
      fetchAgents();
    } catch (err) {
      console.error("saveAgent error:", err);
      toast.error("Failed to add agent");
    }
  };

  // ---------- Policy actions ----------
  const handlePolicyOpen = (policy = null) => {
    setEditingPolicy(policy);
    setPolicyData(
      policy || {
        policyName: "",
        policyType: "",
        coverageAmount: "",
        premiumAmount: "",
        durationInYears: "",
      }
    );
    setOpenPolicyDialog(true);
  };
  const handlePolicyClose = () => setOpenPolicyDialog(false);

  const handleSavePolicy = async () => {
    try {
      if (editingPolicy) {
        await api.put(`/admin/policies/${editingPolicy.id}`, policyData);
        toast.success("Policy updated successfully!");
      } else {
        await api.post("/admin/policies", policyData);
        toast.success("Policy added successfully!");
      }
      handlePolicyClose();
      fetchPolicies();
    } catch (err) {
      console.error("savePolicy error:", err);
      toast.error("Failed to save policy");
    }
  };

  const handleDeletePolicy = async (id) => {
    if (!window.confirm("Delete this policy?")) return;
    try {
      await api.delete(`/admin/policies/${id}`);
      toast.success("Policy deleted!");
      fetchPolicies();
    } catch (err) {
      console.error("deletePolicy error:", err);
      toast.error("Failed to delete policy");
    }
  };

  // ✅ NEW: View customers for a given policy
  const handleViewPolicyCustomers = async (policyId) => {
    try {
      setLoadingPolicyCustomers(true);
      setPolicyCustomersData(null);
      setPolicyCustomersOpen(true);

      const res = await api.get(`/admin/policies/${policyId}/details`);
      setPolicyCustomersData(res.data);
    } catch (err) {
      console.error("Error fetching policy customers:", err);
      toast.error("Failed to fetch policy customers");
      setPolicyCustomersOpen(false);
    } finally {
      setLoadingPolicyCustomers(false);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success("User deleted!");
      fetchUsers();
    } catch (err) {
      console.error("deleteUser error:", err);
      toast.error("Failed to delete user");
    }
  };

  // ---------- Appointment actions ----------
  const handleUpdateAppointmentStatus = async (id, status) => {
    try {
      await api.put(`/admin/appointments/${id}/status?status=${status}`);
      toast.success("Status updated!");
      fetchAppointments();
    } catch (err) {
      console.error("updateAppointmentStatus error:", err);
      toast.error("Failed to update status");
    }
  };

  const handleDeleteAppointment = async (id) => {
    if (!window.confirm("Delete this appointment?")) return;
    try {
      await api.delete(`/admin/appointments/${id}`);
      toast.success("Appointment deleted!");
      fetchAppointments();
    } catch (err) {
      console.error("deleteAppointment error:", err);
      toast.error("Failed to delete appointment");
    }
  };

  const handleLogout = () => {
    toast.success("Logged out successfully!");
    logout();
  };

  // ---------- UI Rendering ----------
  const renderDashboardCards = () => {
    const cards = [
      { title: "Total Agents", count: summary.totalAgents },
      { title: "Total Customers", count: summary.totalCustomers },
      { title: "Total Policies", count: summary.totalPolicies },
      { title: "Appointments", count: summary.totalAppointments },
    ];

    return (
      <Grid container spacing={2} justifyContent="center" alignItems="stretch">
        {cards.map((card) => (
          <Grid
            key={card.title}
            size={{ xs: 12, sm: 6, md: 3 }}
          >
            <Box
              sx={{
                width: "100%",
                background: "#1976d2",
                color: "white",
                p: 3,
                borderRadius: 3,
                textAlign: "center",
                boxShadow: 3,
              }}
            >
              <Typography variant="h6">{card.title}</Typography>
              <Typography variant="h4" fontWeight="bold">
                {typeof card.count === "number" ? card.count : card.count || 0}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    );
  };

  const renderContent = () => {
    switch (selectedMenu) {
      case "Dashboard":
        return (
          <Box p={3}>
            <Typography variant="h5" fontWeight="bold">
              Welcome, Admin 👋
            </Typography>
            <Typography color="text.secondary" mt={1}>
              Quick overview of your system.
            </Typography>

            <Box mt={4}>{renderDashboardCards()}</Box>

            {/* New: Appointments today + pie chart */}
            <Grid container spacing={2} mt={3}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 2, borderRadius: 2 }}>
                  <Typography variant="subtitle1" color="text.secondary">
                    Appointments Today
                  </Typography>
                  <Typography variant="h3" fontWeight="bold" mt={1}>
                    {loadingAppointments ? (
                      <CircularProgress size={24} />
                    ) : (
                      appointmentsTodayCount
                    )}
                  </Typography>
                  <Typography color="text.secondary" mt={1}>
                    Number of appointments scheduled for today.
                  </Typography>

                  <Box mt={2}>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={fetchAppointments}
                    >
                      Refresh Appointments
                    </Button>
                  </Box>
                </Paper>
              </Grid>

              <Grid size={{ xs: 12, md: 8 }}>
                <Paper sx={{ p: 2, borderRadius: 2, height: 300 }}>
                  <Typography variant="subtitle1" color="text.secondary" mb={1}>
                    Appointment Status Distribution
                  </Typography>

                  {loadingAppointments ? (
                    <Box
                      display="flex"
                      justifyContent="center"
                      alignItems="center"
                      height="100%"
                    >
                      <CircularProgress />
                    </Box>
                  ) : appointmentStatusData.length === 0 ? (
                    <Typography>No appointments to show.</Typography>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={appointmentStatusData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={90}
                          fill="#8884d8"
                          label={(entry) => `${entry.name} (${entry.value})`}
                        >
                          {appointmentStatusData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <ReTooltip />
                        <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </Paper>
              </Grid>
            </Grid>

            {/* Extra row below counts: a small summary list */}
            <Grid container spacing={2} mt={3}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Paper sx={{ p: 2, borderRadius: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Quick stats
                  </Typography>
                  <Box mt={1}>
                    <Typography>Total Agents: {summary.totalAgents}</Typography>
                    <Typography>
                      Total Customers: {summary.totalCustomers}
                    </Typography>
                    <Typography>
                      Total Policies: {summary.totalPolicies}
                    </Typography>
                    <Typography>
                      Total Appointments: {summary.totalAppointments}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>

              <Grid size={{ xs: 12, md: 8 }}>
                <Paper sx={{ p: 2, borderRadius: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" mb={1}>
                    Recent Appointments (last 6)
                  </Typography>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Customer</TableCell>
                        <TableCell>Agent</TableCell>
                        <TableCell>Date</TableCell>
                        <TableCell>Time</TableCell>
                        <TableCell>Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {appointments.slice(0, 6).map((a) => (
                        <TableRow key={a.id}>
                          <TableCell>{a.customer?.username}</TableCell>
                          <TableCell>{a.agent?.name}</TableCell>
                          <TableCell>{a.appointmentDate || a.date}</TableCell>
                          <TableCell>{a.timeSlot}</TableCell>
                          <TableCell>
                            {typeof a.status === "string"
                              ? a.status
                              : a.status?.name}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        );

      // ✅ Agents Section
      case "Agents":
        return (
          <Box p={3}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Typography variant="h5" fontWeight="bold">
                Manage Agents 👨‍💼
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddCircle />}
                onClick={handleAgentOpen}
              >
                Add Agent
              </Button>
            </Box>

            <Table sx={{ background: "white" }}>
              <TableHead sx={{ backgroundColor: "#1976d2" }}>
                <TableRow>
                  <TableCell sx={{ color: "white" }}>Name</TableCell>
                  <TableCell sx={{ color: "white" }}>Specialization</TableCell>
                  <TableCell sx={{ color: "white" }}>Availability</TableCell>
                  <TableCell sx={{ color: "white" }}>Location</TableCell>
                  <TableCell sx={{ color: "white" }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {agents.map((agent) => (
                  <TableRow key={agent.id}>
                    <TableCell>{agent.name}</TableCell>
                    <TableCell>{agent.specialization}</TableCell>
                    <TableCell>{agent.availability}</TableCell>
                    <TableCell>{agent.location}</TableCell>
                    <TableCell>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteAgent(agent.id)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* ✅ Add Agent Dialog */}
            <Dialog open={openAgentDialog} onClose={handleAgentClose}>
              <DialogTitle>Add New Agent</DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                {["name", "specialization", "availability", "location"].map(
                  (field) => (
                    <TextField
                      key={field}
                      label={field.charAt(0).toUpperCase() + field.slice(1)}
                      fullWidth
                      margin="dense"
                      value={agentData[field]}
                      onChange={(e) =>
                        setAgentData({ ...agentData, [field]: e.target.value })
                      }
                    />
                  )
                )}
              </DialogContent>
              <DialogActions>
                <Button onClick={handleAgentClose} color="error">
                  Cancel
                </Button>
                <Button onClick={handleSaveAgent} variant="contained">
                  Save
                </Button>
              </DialogActions>
            </Dialog>
          </Box>
        );

      // ✅ Users Section
      case "Users":
        return (
          <Box p={3}>
            <Typography variant="h5" fontWeight="bold" mb={2}>
              Manage Users 👥
            </Typography>
            <Table sx={{ background: "white" }}>
              <TableHead sx={{ backgroundColor: "#1976d2" }}>
                <TableRow>
                  <TableCell sx={{ color: "white" }}>Username</TableCell>
                  <TableCell sx={{ color: "white" }}>Email</TableCell>
                  <TableCell sx={{ color: "white" }}>Phone</TableCell>
                  <TableCell sx={{ color: "white" }}>Role</TableCell>
                  <TableCell sx={{ color: "white" }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>{u.username}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{u.phone}</TableCell>
                    <TableCell>{u.role}</TableCell>
                    <TableCell>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteUser(u.id)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        );

      // ✅ Appointments Section
      case "Appointments":
        return (
          <Box p={3}>
            <Typography variant="h5" fontWeight="bold" mb={2}>
              Manage Appointments 📅
            </Typography>
            <Table sx={{ background: "white" }}>
              <TableHead sx={{ backgroundColor: "#1976d2" }}>
                <TableRow>
                  <TableCell sx={{ color: "white" }}>Customer</TableCell>
                  <TableCell sx={{ color: "white" }}>Agent</TableCell>
                  <TableCell sx={{ color: "white" }}>Date</TableCell>
                  <TableCell sx={{ color: "white" }}>Time Slot</TableCell>
                  <TableCell sx={{ color: "white" }}>Reason</TableCell>
                  <TableCell sx={{ color: "white" }}>Status</TableCell>
                  <TableCell sx={{ color: "white" }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {appointments.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>{a.customer?.username}</TableCell>
                    <TableCell>{a.agent?.name}</TableCell>
                    <TableCell>{a.date || a.appointmentDate}</TableCell>
                    <TableCell>{a.timeSlot}</TableCell>
                    <TableCell>{a.reason}</TableCell>
                    <TableCell>
                      {typeof a.status === "string" ? a.status : a.status?.name}
                    </TableCell>
                    <TableCell>
                      <FormControl size="small" sx={{ mr: 1, minWidth: 120 }}>
                        <InputLabel>Status</InputLabel>
                        <Select
                          value={
                            typeof a.status === "string"
                              ? a.status
                              : a.status?.name || ""
                          }
                          label="Status"
                          onChange={(e) =>
                            handleUpdateAppointmentStatus(a.id, e.target.value)
                          }
                        >
                          <MenuItem value="SCHEDULED">Scheduled</MenuItem>
                          <MenuItem value="PENDING">Pending</MenuItem>
                          <MenuItem value="CONFIRMED">Confirmed</MenuItem>
                          <MenuItem value="CANCELLED">Cancelled</MenuItem>
                        </Select>
                      </FormControl>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteAppointment(a.id)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        );

      // ✅ Policies Section
      case "Policies":
        return (
          <Box p={3}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography variant="h5" fontWeight="bold">
                Manage Policies 🛡️
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddCircle />}
                onClick={() => handlePolicyOpen()}
              >
                Add Policy
              </Button>
            </Box>

            <Table sx={{ mt: 3, background: "white" }}>
              <TableHead sx={{ backgroundColor: "#1976d2" }}>
                <TableRow>
                  <TableCell sx={{ color: "white" }}>Policy Name</TableCell>
                  <TableCell sx={{ color: "white" }}>Type</TableCell>
                  <TableCell sx={{ color: "white" }}>Coverage</TableCell>
                  <TableCell sx={{ color: "white" }}>Premium</TableCell>
                  <TableCell sx={{ color: "white" }}>Duration</TableCell>
                  <TableCell sx={{ color: "white" }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {policies.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>{p.policyName}</TableCell>
                    <TableCell>{p.policyType}</TableCell>
                    <TableCell>{p.coverageAmount}</TableCell>
                    <TableCell>{p.premiumAmount}</TableCell>
                    <TableCell>{p.durationInYears} yrs</TableCell>
                    <TableCell>
                      <IconButton
                        color="primary"
                        onClick={() => handlePolicyOpen(p)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDeletePolicy(p.id)}
                      >
                        <Delete />
                      </IconButton>
                      {/* ✅ NEW: view customers of this policy */}
                      <Button
                        size="small"
                        sx={{ ml: 1 }}
                        variant="outlined"
                        onClick={() => handleViewPolicyCustomers(p.id)}
                      >
                        View Customers
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Add/Edit Policy Dialog */}
            <Dialog open={openPolicyDialog} onClose={handlePolicyClose}>
              <DialogTitle>
                {editingPolicy ? "Edit Policy" : "Add New Policy"}
              </DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                {[
                  "policyName",
                  "policyType",
                  "coverageAmount",
                  "premiumAmount",
                  "durationInYears",
                ].map((field) => (
                  <TextField
                    key={field}
                    label={field.charAt(0).toUpperCase() + field.slice(1)}
                    fullWidth
                    margin="dense"
                    value={policyData[field]}
                    onChange={(e) =>
                      setPolicyData({ ...policyData, [field]: e.target.value })
                    }
                  />
                ))}
              </DialogContent>
              <DialogActions>
                <Button onClick={handlePolicyClose} color="error">
                  Cancel
                </Button>
                <Button onClick={handleSavePolicy} variant="contained">
                  Save
                </Button>
              </DialogActions>
            </Dialog>

            {/* ✅ NEW: Policy customers dialog */}
            <Dialog
              open={policyCustomersOpen}
              onClose={() => setPolicyCustomersOpen(false)}
              fullWidth
              maxWidth="md"
            >
              <DialogTitle>Policy Customers</DialogTitle>
              <DialogContent sx={{ mt: 1 }}>
                {loadingPolicyCustomers ? (
                  <Box
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    py={4}
                  >
                    <CircularProgress />
                  </Box>
                ) : !policyCustomersData ? (
                  <Typography>No data loaded.</Typography>
                ) : (
                  <>
                    <Typography variant="subtitle1" gutterBottom>
                      Policy: {policyCustomersData.policyName} (
                      {policyCustomersData.policyType})
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      Total Customers:{" "}
                      {policyCustomersData.totalCustomers ??
                        policyCustomersData.customers?.length ??
                        0}
                    </Typography>

                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Username</TableCell>
                          <TableCell>Email</TableCell>
                          <TableCell>Phone</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Purchase Date</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {policyCustomersData.customers?.length ? (
                          policyCustomersData.customers.map((c) => (
                            <TableRow key={c.id}>
                              <TableCell>{c.username}</TableCell>
                              <TableCell>{c.email}</TableCell>
                              <TableCell>{c.phone}</TableCell>
                              <TableCell>{c.status}</TableCell>
                              <TableCell>{c.purchaseDate}</TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell colSpan={5}>
                              No customers found for this policy.
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </>
                )}
              </DialogContent>
              <DialogActions>
                <Button
                  onClick={() => setPolicyCustomersOpen(false)}
                  variant="contained"
                >
                  Close
                </Button>
              </DialogActions>
            </Dialog>
          </Box>
        );

      default:
        return <Typography>Invalid section</Typography>;
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "#1565c0",
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap sx={{ flexGrow: 1 }}>
            Admin Dashboard
          </Typography>
          <Typography sx={{ mr: 3 }}>{user?.username}</Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            backgroundColor: "#f5f6fa",
          },
        }}
      >
        <Toolbar />
        <List>
          {[
            { text: "Dashboard", icon: <Dashboard /> },
            { text: "Agents", icon: <AssignmentInd /> },
            { text: "Policies", icon: <Policy /> },
            { text: "Appointments", icon: <EventNote /> },
            { text: "Users", icon: <People /> },
          ].map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                selected={selectedMenu === item.text}
                onClick={() => setSelectedMenu(item.text)}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={handleLogout}>
              <ListItemIcon>
                <Logout />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, bgcolor: "#f9fafc", p: 3 }}>
        <Toolbar />
        {renderContent()}
      </Box>
    </Box>
  );
};

export default AdminDashboard;
