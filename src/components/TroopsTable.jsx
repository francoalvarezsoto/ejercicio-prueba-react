import { Panel } from "primereact/panel";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";

export default function TroopsTable({ warriors, onDelete }) {
  const actionBody = (row) => (
    <Button
      label="Asesinado por la aparición"
      icon="pi pi-times"
      severity="danger"
      size="small"
      onClick={() => onDelete(row.id)}
    />
  );

  return (
    <Panel header="Tropas registradas">
      <DataTable value={warriors} emptyMessage="Aún no hay guerreros.">
        <Column field="nombre" header="Nombre" />
        <Column field="tipo" header="Tipo" />
        <Column field="rango" header="Rango" />
        <Column header="Acciones" body={actionBody} style={{ width: "1%" }} />
      </DataTable>
    </Panel>
  );
}
