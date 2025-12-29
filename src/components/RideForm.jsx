import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function RideForm({ addRide }) {
  const { user } = useContext(AuthContext);

  const [from, setFrom] = useState("");
  const [to] = useState("MU");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState(1);
  const [driver, setDriver] = useState(user?.name || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!from || !time) return alert("All fields required.");

    addRide({
      id: Date.now(),
      from,
      to,
      time,
      seats,
      driver,
      approved: false,
    });

    setFrom(""); setTime(""); setSeats(1); setDriver(user?.name || "");
  };

  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <form className="form" onSubmit={handleSubmit}>
        <div className="page-header" style={{ margin: 0 }}>
          <h3 style={{ margin: 0 }}>Create a Ride Offer</h3>
          <span className="pill">Student</span>
        </div>

        <div className="field">
          <label>From</label>
          <input className="input" value={from} onChange={(e) => setFrom(e.target.value)} />
        </div>

        <div className="field">
          <label>To</label>
          <input className="input" value={to} disabled />
        </div>

        <div className="field">
          <label>Time</label>
          <input className="input" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>

        <div className="field">
          <label>Seats</label>
          <input type="number" min="1" className="input" value={seats} onChange={(e) => setSeats(Number(e.target.value))} />
        </div>

        <div className="field">
          <label>Driver</label>
          <input className="input" value={driver} onChange={(e) => setDriver(e.target.value)} />
        </div>

        <button className="btn btn-primary">Add Ride</button>
      </form>
    </div>
  );
}
