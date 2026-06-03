import { useRecordContext, useGetList } from "react-admin";
import {
  Card, CardContent, Typography, List, ListItem, ListItemText,
  ListItemAvatar, Avatar, Chip,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import { Link } from "react-router-dom";

export const InternsByManager = () => {
  const record = useRecordContext();

  const { data: interns, isPending, error } = useGetList("interns", {
    filter: { managerId: record?.id },
    pagination: { page: 1, perPage: 100 },
  });

  if (!record) return null;

  if (isPending) return <Typography>Chargement des stagiaires...</Typography>;

  if (error) return <Typography color="error">Erreur lors du chargement</Typography>;

  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Stagiaires encadrés ({interns?.length || 0})
        </Typography>
        {interns && interns.length > 0 ? (
          <List disablePadding>
            {interns.map((intern, index) => (
              <ListItem
                key={intern.id}
                component={Link}
                to={`/interns/${intern.id}/show`}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  textDecoration: "none",
                  color: "inherit",
                  "&:hover": { backgroundColor: "#f1f5f9" },
                }}
              >
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: "#2563eb15", color: "#2563eb" }}>
                    <PersonIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={`${intern.firstname} ${intern.lastname}`}
                  secondary={`${intern.department}`}
                  primaryTypographyProps={{ fontWeight: 500 }}
                />
                <Chip
                  label={intern.isRemunerate ? `${intern.remuneration} €` : "Non rémunéré"}
                  color={intern.isRemunerate ? "success" : "default"}
                  size="small"
                  variant="outlined"
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography color="text.secondary" sx={{ py: 2, textAlign: "center" }}>
            Aucun stagiaire encadré
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};
