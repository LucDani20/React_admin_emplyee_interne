import { useRecordContext, useGetOne } from "react-admin";
import { Card, CardContent, Typography } from "@mui/material";

export const ManagerCard = () => {
  const record = useRecordContext();

  const managerId = record?.managerId;

  const { data: manager, isPending, error } = useGetOne(
    "employees",
    { id: managerId },
    { enabled: managerId != null }
  );

  if (!record) return null;

  if (isPending) return <Typography>Chargement du manager...</Typography>;

  if (error) return <Typography color="error">Erreur lors du chargement du manager</Typography>;

  if (!manager) return <Typography>Aucun manager trouvé</Typography>;

  return (
    <Card style={{ marginTop: "1rem" }}>
      <CardContent>
        <Typography variant="h6">Manager : {manager.firstname} {manager.lastname}</Typography>
        <Typography>Département : {manager.department}</Typography>
        <Typography>
          Email : <a href={`mailto:${manager.email}`}>{manager.email}</a>
        </Typography>
        <Typography>Statut : {manager.active ? "Actif" : "Inactif"}</Typography>
      </CardContent>
    </Card>
  );
};
