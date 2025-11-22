import { useState } from "react";
import api from "../services/api";

export default function RegisterOrg() {
  const [orgName, setOrg] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    const res = await api.post("/auth/register", {
      orgName, name, email, password
    });

    localStorage.setItem("token", res.data.token);
    window.location = "/employees";
  };

  return (
    <div>
      <h2>Register Organisation</h2>
      <input placeholder="Org Name" onChange={(e) => setOrg(e.target.value)} />
      <input placeholder="Your Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input placeholder="Password" type="password"
             onChange={(e) => setPassword(e.target.value)} />

      <button onClick={submit}>Register</button>
    </div>
  );
}
