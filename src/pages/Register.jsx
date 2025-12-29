import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handle = (e) => {
    e.preventDefault();
    alert("Registered! Please login.");
    nav("/login");
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 450, margin: "0 auto" }}>
        <h3>Register</h3>

        <form className="form" onSubmit={handle}>
          <div className="field">
            <label>Name</label>
            <input className="input" value={name} onChange={e => setName(e.target.value)} />
          </div>

          <div className="field">
            <label>Email</label>
            <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
          </div>

          <div className="field">
            <label>Password</label>
            <input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} />
          </div>

          <button className="btn btn-primary">Register</button>
        </form>
      </div>
    </div>
  );
}
