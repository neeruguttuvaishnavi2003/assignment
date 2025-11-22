import { useState } from "react";
import api from "../services/api";

export default function EmployeeForm({ reload }) {
  const [first_name, setF] = useState("");
  const [last_name, setL] = useState("");
  const [email, setE] = useState("");

  const submit = async () => {
    await api.post("/employees", { first_name, last_name, email });
    reload();
  };

  return (
    <div>
      <input placeholder="First Name" onChange={(e) => setF(e.target.value)} />
      <input placeholder="Last Name" onChange={(e) => setL(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setE(e.target.value)} />
      <button onClick={submit}>Add Employee</button>
    </div>
  );
}
