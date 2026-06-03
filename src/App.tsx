import { Admin, Resource } from "react-admin";
import jsonServerProvider from "ra-data-json-server";
import { createTheme } from "@mui/material/styles";
import { EmployeeList } from "./employees/EmployeeList";
import { EmployeeCreate } from "./employees/EmployeeCreate";
import { EmployeeEdit } from "./employees/EmployeeEdit";
import { EmployeeShow } from "./employees/EmployeeShow";
import { StagiaireList } from "./stagiaires/StagiaireList";
import { StagiaireCreate } from "./stagiaires/StagiaireCreate";
import { StagiaireEdit } from "./stagiaires/StagiaireEdit";
import { StagiaireShow } from "./stagiaires/StagiaireShow";
import { Dashboard } from "./Dashboard";

const dataProvider = jsonServerProvider("http://localhost:3002");

const theme = createTheme({
  palette: {
    primary: { main: "#2563eb", light: "#60a5fa", dark: "#1d4ed8" },
    secondary: { main: "#0d9488", light: "#2dd4bf", dark: "#0f766e" },
    error: { main: "#dc2626" },
    warning: { main: "#f59e0b" },
    info: { main: "#0ea5e9" },
    success: { main: "#16a34a" },
    background: { default: "#f0f2f5" },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', 'Helvetica', 'Arial', sans-serif",
    h4: { fontWeight: 700, fontSize: "1.75rem" },
    h6: { fontWeight: 600, fontSize: "1.1rem" },
    h2: { fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { textTransform: "none", fontWeight: 500, borderRadius: 8 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },
  },
});

function App() {
  return (
    <Admin
      dataProvider={dataProvider}
      title="Gestion des Employés"
      dashboard={Dashboard}
      theme={theme}
    >
      <Resource
        name="employees"
        options={{ label: "Employés" }}
        list={EmployeeList}
        create={EmployeeCreate}
        edit={EmployeeEdit}
        show={EmployeeShow}
      />
      <Resource
        name="interns"
        options={{ label: "Stagiaires" }}
        list={StagiaireList}
        create={StagiaireCreate}
        edit={StagiaireEdit}
        show={StagiaireShow}
      />
    </Admin>
  );
}

export default App;
