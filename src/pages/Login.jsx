import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const dummyUsers = [
  { email: "admin@mu.edu.lb", password: "admin123", role: "admin", name: "Administrator" },
  { email: "student@mu.edu.lb", password: "123456", role: "student", name: "MU Student" }
];

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handle = (e) => {
    e.preventDefault();
    const found = dummyUsers.find(u => u.email === email && u.password === password);
    if (!found) return alert("Invalid credentials.");
    login(found);
    navigate(found.role === "admin" ? "/admin" : "/");
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 450, margin: "0 auto" }}>
        <h3>Login</h3>

        <form className="form" onSubmit={handle}>
          <div className="field">
            <label>Email</label>
            <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          <button className="btn btn-primary">Login</button>
        </form>
      </div>
    </div>
  );
}
