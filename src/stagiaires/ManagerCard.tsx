import { useRecordContext, useGetOne } from "react-admin";
import { Card, CardContent, Typography, Chip } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import BusinessIcon from "@mui/icons-material/Business";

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
    <Card sx={{ mt: 2, background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)" }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <PersonIcon sx={{ color: "#16a34a" }} />
          Manager : {manager.firstname} {manager.lastname}
        </Typography>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <BusinessIcon sx={{ fontSize: 18, color: "text.secondary" }} />
            <Typography variant="body2" color="text.secondary">
              Département : <strong>{manager.department}</strong>
            </Typography>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <EmailIcon sx={{ fontSize: 18, color: "text.secondary" }} />
            <Typography variant="body2" color="text.secondary">
              Email :{" "}
              <a href={`mailto:${manager.email}`} style={{ color: "#2563eb", textDecoration: "none" }}>
                {manager.email}
              </a>
            </Typography>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 18 }} />
            <Chip
              label={manager.active ? "Actif" : "Inactif"}
              color={manager.active ? "success" : "error"}
              size="small"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
