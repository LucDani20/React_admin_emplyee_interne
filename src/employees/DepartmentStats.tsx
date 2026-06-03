import { useRecordContext, useGetList } from "react-admin";
import { Card, CardContent, Typography } from "@mui/material";
import GroupsIcon from "@mui/icons-material/Groups";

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
    <Card sx={{ mt: 2, background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)" }}>
      <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <div style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: "#2563eb15",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}>
          <GroupsIcon sx={{ fontSize: 28, color: "#2563eb" }} />
        </div>
        <div>
          <Typography variant="body2" color="text.secondary">
            Collègues actifs dans {record.department}
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 700, color: "#2563eb", lineHeight: 1.2 }}>
            {total}
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
};
