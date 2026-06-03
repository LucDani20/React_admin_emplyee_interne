import { useRecordContext, useGetList } from "react-admin";
import { Card, CardContent, Typography, List, ListItem, ListItemText } from "@mui/material";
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
    <Card style={{ marginTop: "1rem" }}>
      <CardContent>
        <Typography variant="h6">Stagiaires encadrés ({interns?.length || 0})</Typography>
        {interns && interns.length > 0 ? (
          <List>
            {interns.map((intern) => (
              <ListItem key={intern.id} component={Link} to={`/interns/${intern.id}/show`}>
                <ListItemText
                  primary={`${intern.firstname} ${intern.lastname}`}
                  secondary={`${intern.department} - ${intern.isRemunerate ? `${intern.remuneration} €` : "Non rémunéré"}`}
                />
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography color="textSecondary">Aucun stagiaire encadré</Typography>
        )}
      </CardContent>
    </Card>
  );
};
