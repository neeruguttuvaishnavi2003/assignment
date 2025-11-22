import { useEffect, useState } from "react";
import api from "../services/api";
import TeamForm from "../components/TeamForm";

export default function Teams() {
  const [teams, setTeams] = useState([]);

  const load = async () => {
    const res = await api.get("/teams");
    setTeams(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>Teams</h2>
      <TeamForm reload={load} />

      {teams.map((t) => (
        <div key={t.id}>{t.name}</div>
      ))}
    </div>
  );
}
