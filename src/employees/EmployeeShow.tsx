import {
  Show,
  TabbedShowLayout,
  Tab,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  TopToolbar,
  ListButton,
  EditButton,
} from "react-admin";
import { Stack } from "@mui/material";
import { InternsByManager } from "./InternsByManager";
import { DepartmentStats } from "./DepartmentStats";

const EmployeeShowActions = () => (
  <TopToolbar>
    <ListButton label="Retour à la liste" />
    <EditButton label="Modifier" />
  </TopToolbar>
);

export const EmployeeShow = () => (
  <Show
    title="Fiche employé"
    actions={<EmployeeShowActions />}
  >
    <TabbedShowLayout>
      <Tab label="Informations personnelles">
        <Stack spacing={1} sx={{ mt: 1 }}>
          <TextField source="id" label="ID" />
          <TextField source="firstname" label="Prénom" />
          <TextField source="lastname" label="Nom" />
          <EmailField source="email" label="Email" />
        </Stack>
      </Tab>
      <Tab label="Employé">
        <Stack spacing={1} sx={{ mt: 1 }}>
          <TextField source="department" label="Département" />
          <NumberField
            source="salary"
            label="Salaire"
            options={{ style: "currency", currency: "EUR" }}
          />
          <BooleanField source="active" label="Actif" />
        </Stack>
      </Tab>
      <Tab label="Stagiaires encadrés">
        <InternsByManager />
      </Tab>
      <Tab label="Statistiques">
        <DepartmentStats />
      </Tab>
    </TabbedShowLayout>
  </Show>
);
