import { useState, useRef } from "react";
import { Panel } from "primereact/panel";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";

const tipos = [
  { label: "Orco", value: "Orco" },
  { label: "Uruk", value: "Uruk" },
];

export default function WarriorsPanel({ ranks, onAdd }) {
  const [nombre, setNombre] = useState("");
  const [tipo, setTipo] = useState(null);
  const [nivel, setNivel] = useState(null);
  const [rango, setRango] = useState(null);
  const toast = useRef(null);

  const rankOptions = ranks.map((r) => ({ label: r, value: r }));

  const showError = (msg) =>
    toast.current.show({ severity: "error", summary: "Validación", detail: msg });

  const handleRegistrar = () => {
    if (!nombre.trim()) return showError("El nombre es obligatorio.");
    if (!tipo) return showError("Debes seleccionar el tipo de guerrero.");
    if (nivel === null || nivel === undefined) return showError("Debes indicar el nivel.");
    if (nivel < 0 || nivel > 100) return showError("El nivel debe estar entre 0 y 100.");
    if (!rango) return showError("Debes seleccionar un rango.");

    // ok → agregamos
    onAdd({ nombre: nombre.trim(), tipo, nivel, rango });

    // limpiar formulario
    setNombre("");
    setTipo(null);
    setNivel(null);
    setRango(null);

    toast.current.show({ severity: "success", summary: "Guardado", detail: "Guerrero registrado." });
  };

  return (
    <Panel header="Ingresar Guerrero" className="p-3">
      <Toast ref={toast} />

      <div className="grid">
        <div className="col-12 md:col-6 flex flex-column gap-3">
          <span className="p-float-label">
            <InputText id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            <label htmlFor="nombre">Nombre del guerrero</label>
          </span>

          <Dropdown
            value={tipo}
            onChange={(e) => setTipo(e.value)}
            options={tipos}
            placeholder="Tipo (Orco / Uruk)"
          />

          <span className="p-float-label">
            <InputNumber
              id="nivel"
              value={nivel}
              onValueChange={(e) => setNivel(e.value)}
              max={100}
              min={0}
              useGrouping={false}
            />
            <label htmlFor="nivel">Nivel (0–100)</label>
          </span>

          <Dropdown
            value={rango}
            onChange={(e) => setRango(e.value)}
            options={rankOptions}
            placeholder="Selecciona un rango"
          />

          <div>
            <Button label="Registrar guerrero" icon="pi pi-check" onClick={handleRegistrar} />
          </div>
        </div>

        {/* lado derecho podría usarse para preview u otra cosa; opcional */}
        <div className="col-12 md:col-6"></div>
      </div>
    </Panel>
  );
}
