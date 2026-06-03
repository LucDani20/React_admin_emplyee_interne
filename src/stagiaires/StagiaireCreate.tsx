import { useWatch } from "react-hook-form";
import {
  Create,
  SimpleForm,
  TextInput,
  NumberInput,
  BooleanInput,
  ReferenceInput,
  SelectInput,
  required,
  email,
} from "react-admin";
import { Divider, Typography } from "@mui/material";

const departmentChoices = [
  { id: "Informatique", name: "Informatique" },
  { id: "Marketing", name: "Marketing" },
  { id: "RH", name: "RH" },
  { id: "Finance", name: "Finance" },
];

const InternCreateForm = () => {
  const isRemunerate = useWatch({ name: "isRemunerate" });

  return (
    <>
      <Typography variant="h6" sx={{ mt: 1, mb: 0.5 }}>
        Informations personnelles
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <TextInput
        source="firstname"
        label="Prénom"
        validate={[required("Le prénom est obligatoire")]}
        fullWidth
      />
      <TextInput
        source="lastname"
        label="Nom"
        validate={[required("Le nom est obligatoire")]}
        fullWidth
      />
      <TextInput
        source="email"
        label="Email"
        validate={[
          required("L'email est obligatoire"),
          email("Format d'email invalide"),
        ]}
        fullWidth
      />
      <Typography variant="h6" sx={{ mt: 3, mb: 0.5 }}>
        Informations du stage
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <SelectInput
        source="department"
        label="Département"
        choices={departmentChoices}
        validate={[required("Le département est obligatoire")]}
        fullWidth
      />
      <ReferenceInput
        source="managerId"
        reference="employees"
        label="Manager"
        filter={{ active: true }}
      >
        <SelectInput
          optionText={(record) => `${record.firstname} ${record.lastname} (${record.department})`}
          validate={[required("Le manager est obligatoire")]}
        />
      </ReferenceInput>
      <BooleanInput source="isRemunerate" label="Stage rémunéré" defaultValue={false} />
      {isRemunerate && (
        <NumberInput
          source="remuneration"
          label="Rémunération (€)"
          validate={[
            required("La rémunération est obligatoire pour un stage rémunéré"),
          ]}
          min={0}
          fullWidth
        />
      )}
    </>
  );
};

export const StagiaireCreate = () => (
  <Create title="Créer un stagiaire" redirect="list">
    <SimpleForm>
      <InternCreateForm />
    </SimpleForm>
  </Create>
);
