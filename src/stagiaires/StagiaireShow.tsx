import {
  Show,
  SimpleShowLayout,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  ReferenceField,
  TopToolbar,
  ListButton,
  EditButton,
} from "react-admin";
import { ManagerCard } from "./ManagerCard";

const StagiaireShowActions = () => (
  <TopToolbar>
    <ListButton label="Retour à la liste" />
    <EditButton label="Modifier" />
  </TopToolbar>
);

export const StagiaireShow = () => (
  <Show title="Fiche stagiaire" actions={<StagiaireShowActions />}>
    <SimpleShowLayout>
      <TextField source="id" label="ID" />
      <TextField source="firstname" label="Prénom" />
      <TextField source="lastname" label="Nom" />
      <EmailField source="email" label="Email" />
      <TextField source="department" label="Département" />
      <ReferenceField source="managerId" reference="employees" label="Manager" link="show">
        <TextField source="firstname" />
      </ReferenceField>
      <BooleanField source="isRemunerate" label="Rémunéré" />
      <NumberField
        source="remuneration"
        label="Rémunération"
        options={{ style: "currency", currency: "EUR" }}
      />
      <ManagerCard />
    </SimpleShowLayout>
  </Show>
);
