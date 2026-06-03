import { useGetList } from "react-admin";
import { Card, CardContent, Typography, Grid } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SchoolIcon from "@mui/icons-material/School";
import PaidIcon from "@mui/icons-material/Paid";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

const StatCard = ({ title, value, icon: Icon, color }: { title: string; value: number | string; icon: React.ElementType; color: string }) => (
  <Card sx={{ height: "100%" }}>
    <CardContent
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 3,
        "&:last-child": { pb: 3 },
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: `${color}15`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <Icon sx={{ fontSize: 28, color }} />
      </div>
      <div>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mb: 0.5 }}>
          {title}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {value}
        </Typography>
      </div>
    </CardContent>
  </Card>
);

const COLORS = ["#2563eb", "#dc2626", "#16a34a", "#f59e0b", "#7c3aed"];

export const Dashboard = () => {
  const { total: totalEmployees } = useGetList("employees", {
    pagination: { page: 1, perPage: 1 },
  });

  const { total: activeEmployees } = useGetList("employees", {
    filter: { active: true },
    pagination: { page: 1, perPage: 1 },
  });

  const { total: totalInterns } = useGetList("interns", {
    pagination: { page: 1, perPage: 1 },
  });

  const { total: paidInterns } = useGetList("interns", {
    filter: { isRemunerate: true },
    pagination: { page: 1, perPage: 1 },
  });

  const { data: employees } = useGetList("employees", {
    pagination: { page: 1, perPage: 100 },
  });

  const { data: interns } = useGetList("interns", {
    pagination: { page: 1, perPage: 100 },
  });

  const deptData = (employees ?? [])
    .reduce<Record<string, number>>((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {});

  const deptChart = Object.entries(deptData).map(([department, count]) => ({
    department,
    count,
  }));

  const internsDeptData = (interns ?? [])
    .reduce<Record<string, number>>((acc, intern) => {
      acc[intern.department] = (acc[intern.department] || 0) + 1;
      return acc;
    }, {});

  const internsDeptChart = Object.entries(internsDeptData).map(([department, count]) => ({
    department,
    count,
  }));

  const activeCount = employees?.filter((e) => e.active).length ?? 0;
  const inactiveCount = (employees?.length ?? 0) - activeCount;
  const statusChart = [
    { name: "Actifs", value: activeCount },
    { name: "Inactifs", value: inactiveCount },
  ];

  const remuneratedCount = interns?.filter((i) => i.isRemunerate).length ?? 0;
  const unremuneratedCount = (interns?.length ?? 0) - remuneratedCount;
  const remunerationChart = [
    { name: "Rémunérés", value: remuneratedCount },
    { name: "Non rémunérés", value: unremuneratedCount },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Tableau de bord
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 } as any}>
          <StatCard title="Total employés" value={totalEmployees ?? "..."} icon={PeopleIcon} color="#2563eb" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 } as any}>
          <StatCard title="Employés actifs" value={activeEmployees ?? "..."} icon={CheckCircleIcon} color="#16a34a" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 } as any}>
          <StatCard title="Total stagiaires" value={totalInterns ?? "..."} icon={SchoolIcon} color="#f59e0b" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 } as any}>
          <StatCard title="Stagiaires rémunérés" value={paidInterns ?? "..."} icon={PaidIcon} color="#0d9488" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 } as any}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Employés par département
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={deptChart}>
                  <XAxis dataKey="department" tick={{ fontSize: 13 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 13 }} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }} />
                  <Bar dataKey="count" fill="#2563eb" name="Employés" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 } as any}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Statut des employés
              </Typography>
              <ResponsiveContainer width="100%" height={340}>
                <PieChart>
                  <Pie
                    data={statusChart}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    outerRadius={90}
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {statusChart.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 } as any}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Stagiaires par département
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={internsDeptChart}>
                  <XAxis dataKey="department" tick={{ fontSize: 13 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 13 }} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }} />
                  <Bar dataKey="count" fill="#0d9488" name="Stagiaires" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 } as any}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Rémunération des stagiaires
              </Typography>
              <ResponsiveContainer width="100%" height={340}>
                <PieChart>
                  <Pie
                    data={remunerationChart}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    outerRadius={90}
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {remunerationChart.map((_, i) => (
                      <Cell key={i} fill={[COLORS[0], COLORS[3]][i]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
};
