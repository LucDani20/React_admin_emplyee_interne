import { useGetList } from "react-admin";
import { Card, CardContent, Typography, Grid } from "@mui/material";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

const StatCard = ({ title, value }: { title: string; value: number | string }) => (
  <Card>
    <CardContent style={{ textAlign: "center" }}>
      <Typography variant="h6" color="textSecondary">{title}</Typography>
      <Typography variant="h2" color="primary">{value}</Typography>
    </CardContent>
  </Card>
);

const COLORS = ["#1976d2", "#d32f2f", "#388e3c", "#f57c00", "#7b1fa2"];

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
      <Typography variant="h4" style={{ marginBottom: "2rem" }}>
        Tableau de bord
      </Typography>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 } as any}>
          <StatCard title="Total employés" value={totalEmployees ?? "..."} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 } as any}>
          <StatCard title="Employés actifs" value={activeEmployees ?? "..."} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 } as any}>
          <StatCard title="Total stagiaires" value={totalInterns ?? "..."} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 } as any}>
          <StatCard title="Stagiaires rémunérés" value={paidInterns ?? "..."} />
        </Grid>
      </Grid>

      <Grid container spacing={3} style={{ marginTop: "2rem" }}>
        <Grid size={{ xs: 12, md: 6 } as any}>
          <Card>
            <CardContent>
              <Typography variant="h6" style={{ marginBottom: "1rem" }}>
                Employés par département
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={deptChart}>
                  <XAxis dataKey="department" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#1976d2" name="Employés" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 } as any}>
          <Card>
            <CardContent>
              <Typography variant="h6" style={{ marginBottom: "1rem" }}>
                Statut des employés
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={statusChart}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {statusChart.map((_, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 } as any}>
          <Card>
            <CardContent>
              <Typography variant="h6" style={{ marginBottom: "1rem" }}>
                Stagiaires par département
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={internsDeptChart}>
                  <XAxis dataKey="department" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#388e3c" name="Stagiaires" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 } as any}>
          <Card>
            <CardContent>
              <Typography variant="h6" style={{ marginBottom: "1rem" }}>
                Rémunération des stagiaires
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={remunerationChart}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {remunerationChart.map((_, i) => (
                      <Cell key={i} fill={[COLORS[0], COLORS[3]][i]} />
                    ))}
                  </Pie>
                  <Tooltip />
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
