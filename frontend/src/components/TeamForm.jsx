import { useState } from "react";
import api from "../services/api";

export default function TeamForm({ reload }) {
  const [name, setName] = useState("");

  const submit = async () => {
    await api.post("/teams", { name });
    reload();
  };

  return (
    <div>
      <input placeholder="Team Name" onChange={(e) => setName(e.target.value)} />
      <button onClick={submit}>Add Team</button>
    </div>
  );
}
