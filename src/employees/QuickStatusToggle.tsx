import { useRecordContext, useUpdate } from "react-admin";
import { Button } from "@mui/material";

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
      variant="contained"
      color={record.active ? "success" : "error"}
      onClick={handleToggle}
      disabled={isPending}
      size="small"
    >
      {record.active ? "Désactiver" : "Activer"}
    </Button>
  );
};
