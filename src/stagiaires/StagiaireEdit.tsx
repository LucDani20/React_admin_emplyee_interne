import { useWatch } from "react-hook-form";
import {
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  BooleanInput,
  ReferenceInput,
  SelectInput,
  required,
  email,
  useRecordContext,
} from "react-admin";

const departmentChoices = [
  { id: "Informatique", name: "Informatique" },
  { id: "Marketing", name: "Marketing" },
  { id: "RH", name: "RH" },
  { id: "Finance", name: "Finance" },
];

const StagiaireTitle = () => {
  const record = useRecordContext();
  if (!record) return <span>Modifier un stagiaire</span>;
  return <span>Modifier : {record.firstname} {record.lastname}</span>;
};

const InternEditForm = () => {
  const isRemunerate = useWatch({ name: "isRemunerate" });

  return (
    <>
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
      <BooleanInput source="isRemunerate" label="Stage rémunéré" />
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

export const StagiaireEdit = () => (
  <Edit title={<StagiaireTitle />}>
    <SimpleForm>
      <InternEditForm />
    </SimpleForm>
  </Edit>
);
