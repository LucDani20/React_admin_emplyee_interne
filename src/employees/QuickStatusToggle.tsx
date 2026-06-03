import { useRecordContext, useUpdate } from "react-admin";
import { Button } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

export const QuickStatusToggle = () => {
  const record = useRecordContext();
  const [update, { isPending }] = useUpdate();

  if (!record) return null;

  const handleToggle = () => {
    update(
      "employees",
      { id: record.id, data: { ...record, active: !record.active }, previousData: record },
    );
  };

  return (
    <Button
      variant="outlined"
      color={record.active ? "success" : "error"}
      onClick={handleToggle}
      disabled={isPending}
      size="small"
      startIcon={record.active ? <CheckCircleIcon /> : <CancelIcon />}
      sx={{ minWidth: 120 }}
    >
      {record.active ? "Désactiver" : "Activer"}
    </Button>
  );
};
