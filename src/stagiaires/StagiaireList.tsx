import { useState } from "react";
import {
  List,
  Datagrid,
  TextField,
  EmailField,
  NumberField,
  BooleanField,
  ReferenceField,
  SearchInput,
  SelectInput,
  EditButton,
  DeleteButton,
  useCreate,
  useRefresh,
  useNotify,
} from "react-admin";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField as MuiTextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const stagiaireFilters = [
  <SearchInput source="q" alwaysOn />,
  <SelectInput
    source="department"
    label="Département"
    choices={[
      { id: "Informatique", name: "Informatique" },
      { id: "Marketing", name: "Marketing" },
      { id: "RH", name: "RH" },
      { id: "Finance", name: "Finance" },
    ]}
  />,
  <SelectInput
    source="isRemunerate"
    label="Rémunéré"
    choices={[
      { id: true, name: "Rémunéré" },
      { id: false, name: "Non rémunéré" },
    ]}
  />,
];

export const StagiaireList = () => {
  const [open, setOpen] = useState(false);
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [managerId, setManagerId] = useState("");
  const [create, { isPending }] = useCreate();
  const refresh = useRefresh();
  const notify = useNotify();

  const handleQuickCreate = async () => {
    try {
      await create(
        "interns",
        { data: { firstname, lastname, managerId: parseInt(managerId), department: "Informatique", isRemunerate: false, remuneration: 0 } },
        { returnPromise: true }
      );
      setOpen(false);
      setFirstname("");
      setLastname("");
      setManagerId("");
      refresh();
      notify("Stagiaire créé avec succès", { type: "success" });
    } catch {
      notify("Erreur lors de la création", { type: "error" });
    }
  };

  return (
    <>
      <List
        filters={stagiaireFilters}
        perPage={5}
        sort={{ field: "id", order: "ASC" }}
        title="Liste des Stagiaires"
      >
        <Datagrid
          rowClick="show"
          sx={{
            "& .RaDatagrid-rowOdd": { backgroundColor: "#f8fafc" },
            "& .RaDatagrid-rowEven": { backgroundColor: "white" },
          }}
        >
          <TextField source="firstname" label="Prénom" />
          <TextField source="lastname" label="Nom" />
          <EmailField source="email" label="Email" />
          <TextField source="department" label="Département" />
          <ReferenceField source="managerId" reference="employees" label="Manager">
            <TextField source="firstname" />
          </ReferenceField>
          <BooleanField source="isRemunerate" label="Rémunéré" />
          <NumberField
            source="remuneration"
            label="Rémunération"
            options={{ style: "currency", currency: "EUR" }}
          />
          <EditButton label="Modifier" />
          <DeleteButton label="Supprimer" />
        </Datagrid>
      </List>
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "0 1rem 1rem" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setOpen(true)}
          startIcon={<AddIcon />}
        >
          Ajouter stagiaire rapide
        </Button>
      </div>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle>
          <Typography variant="h6">Ajouter un stagiaire rapide</Typography>
        </DialogTitle>
        <DialogContent>
          <MuiTextField
            label="Prénom"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <MuiTextField
            label="Nom"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          <MuiTextField
            label="ID du manager"
            type="number"
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button onClick={() => setOpen(false)} color="inherit">
            Annuler
          </Button>
          <Button
            onClick={handleQuickCreate}
            variant="contained"
            disabled={isPending || !firstname || !lastname || !managerId}
          >
            Créer
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
