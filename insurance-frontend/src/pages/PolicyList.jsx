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
  Box,
  CircularProgress,
  Chip,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const PolicyList = () => {
  const [policies, setPolicies] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [openBuyDialog, setOpenBuyDialog] = useState(false);
  const [buyLoading, setBuyLoading] = useState(false);
  const [selectedAgentId, setSelectedAgentId] = useState("");

  const { user } = useAuth();

  const emptyPolicy = {
    policyName: "",
    policyType: "",
    description: "",
    premiumAmount: "",
    coverageAmount: "",
    durationInYears: "",
  };
  const [formData, setFormData] = useState(emptyPolicy);

  // ---------- Role normalization helper ----------
  const normalizeRoles = (roleField) => {
    if (!roleField) return [];
    if (Array.isArray(roleField)) return roleField.map(String);
    if (typeof roleField === "string") {
      return roleField.includes(",")
        ? roleField.split(",").map((r) => r.trim())
        : [roleField.trim()];
    }
    return [String(roleField)];
  };

  const rolesNormalized = normalizeRoles(user?.role);
  const isAdmin =
    rolesNormalized.some((r) => r.toUpperCase().includes("ADMIN")) ||
    rolesNormalized.includes("ROLE_ADMIN");
  const isCustomer =
    rolesNormalized.some((r) => r.toUpperCase().includes("CUSTOMER")) ||
    rolesNormalized.includes("ROLE_CUSTOMER");

  // ---------- Fetch policies ----------
  const fetchPolicies = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8080/policies/all", {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      setPolicies(res.data || []);
    } catch (err) {
      console.error("fetchPolicies error:", err);
      toast.error("Failed to load policies");
    } finally {
      setLoading(false);
    }
  };

  // ---------- Fetch agents for buying ----------
  const fetchAgents = async () => {
    try {
      const res = await axios.get("http://localhost:8080/agent/all", {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      setAgents(res.data || []);
    } catch (err) {
      console.error("fetchAgents error:", err);
      toast.error("Failed to load agents");
    }
  };

  // load when token ready
  useEffect(() => {
    if (user?.token) {
      fetchPolicies();
      fetchAgents();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.token]);

  // ---------- Admin: Add / Edit / Delete ----------
  const handleOpen = (policy = null) => {
    setSelectedPolicy(policy);
    setEditMode(!!policy);
    setFormData(policy || emptyPolicy);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
    setFormData(emptyPolicy);
  };
  const handleSave = async () => {
    try {
      if (!user?.token) throw new Error("Not authenticated");
      if (editMode) {
        await axios.put(
          `http://localhost:8080/policies/update/${selectedPolicy.id}`,
          formData,
          { headers: { Authorization: `Bearer ${user.token}` } }
        );
        toast.success("Policy updated successfully!");
      } else {
        await axios.post("http://localhost:8080/policies/add", formData, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        toast.success("Policy added successfully!");
      }
      handleClose();
      fetchPolicies();
    } catch (err) {
      console.error("handleSave error:", err);
      toast.error("Error saving policy");
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this policy?")) return;
    try {
      await axios.delete(`http://localhost:8080/policies/delete/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      toast.success("Policy deleted!");
      fetchPolicies();
    } catch (err) {
      console.error("handleDelete error:", err);
      toast.error("Failed to delete policy");
    }
  };

  // ---------- Customer: Buy flow ----------
  const handleBuyClick = (policy) => {
    setSelectedPolicy(policy);
    setOpenBuyDialog(true);
  };
  const handleCloseBuyDialog = () => {
    setOpenBuyDialog(false);
    setSelectedPolicy(null);
    setSelectedAgentId("");
  };

  const handleConfirmBuy = async () => {
    if (!selectedPolicy) return;
    if (!selectedAgentId) {
      toast.error("Please select an agent before buying");
      return;
    }

    setBuyLoading(true);
    try {
      await axios.post(
        `http://localhost:8080/user-policies/buy/${selectedPolicy.id}?agentId=${selectedAgentId}`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      toast.success(
        "Policy purchase request sent successfully — awaiting agent confirmation!"
      );
      handleCloseBuyDialog();
      fetchPolicies();
    } catch (err) {
      console.error("handleConfirmBuy error:", err);
      toast.error("Failed to buy policy");
    } finally {
      setBuyLoading(false);
    }
  };

  if (loading)
    return (
      <Box textAlign="center" mt={6}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box
      sx={{
        background: "linear-gradient(to bottom right, #f8fbff, #ffffff)",
        minHeight: "100vh",
        p: { xs: 2, md: 5 },
      }}
    >
      <Typography variant="h4" textAlign="center" fontWeight="bold" mb={4}>
        Insurance Policies 🛡️
      </Typography>

      {isAdmin && (
        <Box textAlign="center" mb={3}>
          <Button variant="contained" onClick={() => handleOpen()}>
            + Add New Policy
          </Button>
        </Box>
      )}

      <Grid container spacing={3} justifyContent="center">
        {policies.map((policy) => (
          <Grid item key={policy.id} xs={12} sm={6} md={4} lg={3}>
            <Card
              sx={{
                width: "100%",
                minHeight: 280,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRadius: 3,
                boxShadow: 4,
                transition: "0.3s",
                "&:hover": { transform: "translateY(-5px)" },
              }}
            >
              <CardContent>
                <Typography variant="h6" fontWeight="bold">
                  {policy.policyName}
                </Typography>
                <Chip
                  label={policy.policyType}
                  color="primary"
                  size="small"
                  sx={{ mt: 1, mb: 2 }}
                />
                <Typography color="text.secondary">{policy.description}</Typography>
                <Typography mt={1}>💰 Premium: ₹{policy.premiumAmount}</Typography>
                <Typography>🕒 Duration: {policy.durationInYears} years</Typography>
                <Typography>💼 Coverage: ₹{policy.coverageAmount}</Typography>

                {isCustomer && (
                  <Box mt={2}>
                    <Button
                      variant="contained"
                      fullWidth
                      onClick={() => handleBuyClick(policy)}
                    >
                      Buy Policy
                    </Button>
                  </Box>
                )}

                {isAdmin && (
                  <Box mt={2} display="flex" gap={1}>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleOpen(policy)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(policy.id)}
                    >
                      Delete
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Add/Edit Policy Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editMode ? "Edit Policy" : "Add New Policy"}</DialogTitle>
        <DialogContent sx={{ mt: 1 }}>
          {Object.keys(emptyPolicy).map((field) => (
            <TextField
              key={field}
              margin="dense"
              label={field.replace(/([A-Z])/g, " $1")}
              fullWidth
              value={formData[field]}
              onChange={(e) =>
                setFormData({ ...formData, [field]: e.target.value })
              }
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Buy Policy Dialog */}
      <Dialog open={openBuyDialog} onClose={handleCloseBuyDialog}>
        <DialogTitle>Confirm Your Purchase</DialogTitle>
        <DialogContent sx={{ mt: 1 }}>
          {selectedPolicy && (
            <>
              <Typography variant="h6" fontWeight="bold">
                {selectedPolicy.policyName}
              </Typography>
              <Typography color="text.secondary">
                {selectedPolicy.policyType}
              </Typography>
              <Divider sx={{ my: 2 }} />

              <Typography>
                💰 Premium: ₹{selectedPolicy.premiumAmount}
              </Typography>
              <Typography>
                💼 Coverage: ₹{selectedPolicy.coverageAmount}
              </Typography>
              <Typography>
                🕒 Duration: {selectedPolicy.durationInYears} years
              </Typography>

              {/* Agent selection dropdown */}
              <FormControl fullWidth size="small" sx={{ mt: 3 }}>
                <InputLabel>Select Agent</InputLabel>
                <Select
                  value={selectedAgentId || ""}
                  label="Select Agent"
                  onChange={(e) => setSelectedAgentId(e.target.value)}
                >
                  {agents.map((a) => (
                    <MenuItem key={a.id} value={a.id}>
                      {a.name} — {a.specialization}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseBuyDialog}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleConfirmBuy}
            disabled={buyLoading}
          >
            {buyLoading ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Confirm & Buy"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PolicyList;
