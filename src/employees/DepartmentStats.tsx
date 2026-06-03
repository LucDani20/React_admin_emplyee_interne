import { useRecordContext, useGetList } from "react-admin";
import { Card, CardContent, Typography } from "@mui/material";

export const DepartmentStats = () => {
  const record = useRecordContext();

  const { total, isPending, error } = useGetList("employees", {
    filter: { department: record?.department, active: true },
    pagination: { page: 1, perPage: 1 },
  });

  if (!record) return null;

  if (isPending) return <Typography>Calcul...</Typography>;

  if (error) return <Typography color="error">Erreur</Typography>;

  return (
    <Card style={{ marginTop: "1rem" }}>
      <CardContent>
        <Typography variant="h6">Statistiques du département {record.department}</Typography>
        <Typography variant="h3" color="primary">{total}</Typography>
        <Typography>collègues actifs dans ce département</Typography>
      </CardContent>
    </Card>
  );
};
