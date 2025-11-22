import { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";

export default function Employees() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await api.get("/employees");
    setData(res.data);
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>Employees</h2>
      <EmployeeForm reload={load} />

      {data.map((e) => (
        <div key={e.id}>
          {e.first_name} {e.last_name} — {e.email}
        </div>
      ))}
    </div>
  );
}
