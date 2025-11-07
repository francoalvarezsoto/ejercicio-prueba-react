// App.jsx
import { useState } from "react";
import { Toolbar } from "primereact/toolbar";
import RanksPanel from "./components/RanksPanel";
import WarriorsPanel from "./components/WarriorsPanel";
import TroopsTable from "./components/TroopsTable";

export default function App() {
  const [ranks, setRanks] = useState([]);
  const [warriors, setWarriors] = useState([]);

  const anillo = (
    <div className="flex align-items-center gap-2">
      <img src="/ring.png" alt="Anillo Único" width="28" height="28" />
    </div>
  );
  const uno = (
    <div className="flex align-items-center">
      <span className="text-lg font-bold">Uno para dominarlos a todos</span>
    </div>
  );

  const handleAddWarrior = (g) =>
    setWarriors((prev) => [...prev, { id: crypto.randomUUID(), ...g }]);

  const handleDeleteWarrior = (id) =>
    setWarriors((prev) => prev.filter((w) => w.id !== id));

  return (
    <div className="p-3">
      <Toolbar left={anillo} right={uno} />

      <div className="mt-4">
        <RanksPanel ranks={ranks} setRanks={setRanks} />
      </div>

      {ranks.length > 0 && (
        <div className="grid mt-4">
          <div className="col-12 lg:col-6">
            <WarriorsPanel ranks={ranks} onAdd={handleAddWarrior} />
          </div>
          <div className="col-12 lg:col-6">
            <TroopsTable warriors={warriors} onDelete={handleDeleteWarrior} />
          </div>
        </div>
      )}
    </div>
  );
}
