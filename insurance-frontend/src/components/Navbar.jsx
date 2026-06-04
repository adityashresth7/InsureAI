import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import { KeyboardArrowDown } from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Hide Navbar on agent dashboard
  if (user?.role?.includes("AGENT") && location.pathname === "/agent-dashboard") {
    return null;
  }

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleMenu = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e0e0e0",
        color: "#0d47a1",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: { xs: 2, md: 5 },
        }}
      >
        {/* ✅ Brand Logo */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontFamily: "Poppins, sans-serif",
            letterSpacing: 0.5,
            cursor: "pointer",
            color: "#0d47a1",
          }}
          onClick={() =>
            navigate(user?.role === "ROLE_ADMIN" ? "/admin" : "/agents")
          }
        >
          InsurEase<span style={{ color: "#1976d2" }}>Pro</span>
        </Typography>

        {/* ✅ Navigation Links */}
        {user && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            {user.role === "ROLE_ADMIN" ? (
              <>
                <Button
                  sx={{
                    textTransform: "none",
                    fontWeight: 500,
                    color: "#0d47a1",
                    "&:hover": { color: "#1565c0" },
                  }}
                  onClick={() => navigate("/admin")}
                >
                  Dashboard
                </Button>

                <Button
                  sx={{
                    textTransform: "none",
                    fontWeight: 500,
                    color: "#0d47a1",
                    "&:hover": { color: "#1565c0" },
                  }}
                  onClick={() => navigate("/policies")}
                >
                  Policies
                </Button>
              </>
            ) : (
              <>
                <Button
                  sx={{
                    textTransform: "none",
                    fontWeight: 500,
                    color: "#0d47a1",
                    "&:hover": { color: "#1565c0" },
                  }}
                  onClick={() => navigate("/agents")}
                >
                  Agents
                </Button>

                <Button
                  sx={{
                    textTransform: "none",
                    fontWeight: 500,
                    color: "#0d47a1",
                    "&:hover": { color: "#1565c0" },
                  }}
                  onClick={() => navigate("/appointments")}
                >
                  My Appointments
                </Button>

                <Button
                  sx={{
                    textTransform: "none",
                    fontWeight: 500,
                    color: "#0d47a1",
                    "&:hover": { color: "#1565c0" },
                  }}
                  onClick={() => navigate("/policies")}
                >
                  Policies
                </Button>
              </>
            )}
          </Box>
        )}

        {/* ✅ Profile Dropdown */}
        {user && (
          <>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <IconButton onClick={handleMenu} sx={{ p: 0 }}>
                <Avatar
                  sx={{
                    bgcolor: "#1565c0",
                    width: 36,
                    height: 36,
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  {user.username ? user.username.charAt(0).toUpperCase() : "U"}
                </Avatar>
                <KeyboardArrowDown sx={{ color: "#0d47a1", ml: 0.3 }} />
              </IconButton>
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              PaperProps={{
                sx: {
                  mt: 1,
                  borderRadius: 2,
                  minWidth: 190,
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
                },
              }}
            >
              {[
                <MenuItem key="user" disabled>
                  <Typography sx={{ fontWeight: 600 }}>
                    {user.username}
                  </Typography>
                </MenuItem>,
                <Divider key="divider1" />,
                user.role === "ROLE_ADMIN" ? (
                  <MenuItem
                    key="adminDash"
                    onClick={() => {
                      navigate("/admin");
                      handleClose();
                    }}
                  >
                    Dashboard
                  </MenuItem>
                ) : (
                  [
                    <MenuItem
                      key="home"
                      onClick={() => {
                        navigate("/agents");
                        handleClose();
                      }}
                    >
                      Home
                    </MenuItem>,
                    <MenuItem
                      key="appointments"
                      onClick={() => {
                        navigate("/appointments");
                        handleClose();
                      }}
                    >
                      My Appointments
                    </MenuItem>,
                    <MenuItem
                      key="mypolicies"
                      onClick={() => {
                        navigate("/my-policies");
                        handleClose();
                      }}
                    >
                      My Policies
                    </MenuItem>,
                  ]
                ),
                <Divider key="divider2" />,
                <MenuItem
                  key="logout"
                  onClick={() => {
                    handleClose();
                    logout();
                  }}
                  sx={{ color: "#d32f2f" }}
                >
                  Logout
                </MenuItem>,
              ]}
            </Menu>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;