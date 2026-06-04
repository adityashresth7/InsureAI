import { Card, CardContent, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const AgentCard = ({ agent }) => {
  const navigate = useNavigate();
  return (
    <Card elevation={3}>
      <CardContent>
        <Typography variant="h6">{agent.name}</Typography>
        <Typography variant="body2">Specialization: {agent.specialization}</Typography>
        <Typography variant="body2">Availability: {agent.availability}</Typography>
        <Button
          variant="contained"
          color="secondary"
          sx={{ mt: 2 }}
          onClick={() => navigate(`/book/${agent.id}`)}
        >
          Book Appointment
        </Button>
      </CardContent>
    </Card>
  );
};

export default AgentCard;
