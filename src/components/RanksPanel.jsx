import { useState } from "react";
import { Panel } from "primereact/panel";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { DataScroller } from "primereact/datascroller";

export default function RanksPanel({ ranks, setRanks }) {
  const [rango, setRango] = useState("");

  const agregarRango = () => {
    const v = rango.trim();
    if (!v) return;
    if (ranks.some(r => r.toLowerCase() === v.toLowerCase())) return; // evitar duplicados
    setRanks([...ranks, v]);
    setRango("");
  };

  const itemTemplate = (r, i) => (
    <div className="p-2 border-bottom-1 surface-border">{i + 1}. {r}</div>
  );

  return (
    <Panel header="Ingresar Categoría de Guerrero" className="p-3">
      <div className="flex flex-column md:flex-row align-items-center gap-2 mb-3">
        <InputText
          value={rango}
          onChange={(e) => setRango(e.target.value)}
          placeholder="Nombre del rango"
        />
        <Button label="Registrar" icon="pi pi-plus" onClick={agregarRango} />
      </div>

      <DataScroller
        value={ranks}
        itemTemplate={itemTemplate}
        rows={5}
        header="Rangos Registrados"
        emptyMessage="Aún no hay rangos registrados."
      />
    </Panel>
  );
}
