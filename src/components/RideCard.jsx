import { Link } from "react-router-dom";
import { useState } from "react";

export default function RideCard({ ride, currentUser, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [newFrom, setNewFrom] = useState(ride.from);
  const [newTime, setNewTime] = useState(ride.time);
  const [newSeats, setNewSeats] = useState(ride.seats);

  const save = () => {
    onEdit(ride.id, { ...ride, from: newFrom, time: newTime, seats: newSeats });
    setEditing(false);
  };

  const can = currentUser?.name === ride.driver;

  return (
    <div className="card">
      {!editing ? (
        <div className="ride">
          <div className="ride-main">
            <h3>
              <Link to={`/rides/${ride.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                {ride.from} → {ride.to}
              </Link>
            </h3>
            <p><strong>Driver:</strong> {ride.driver}</p>
            <p><strong>Time:</strong> {ride.time}</p>
            <p><strong>Seats:</strong> {ride.seats}</p>
            <p style={{ color: "var(--muted)" }}>
              {ride.approved ? "Approved" : "Pending approval"}
            </p>
          </div>

          {can && (
            <div className="ride-actions">
              <button className="action-btn" onClick={() => setEditing(true)}>Edit</button>
              <button className="action-btn destructive" onClick={() => onDelete(ride.id)}>Delete</button>
            </div>
          )}
        </div>
      ) : (
        <div>
          <h4>Edit Ride</h4>

          <div className="field">
            <label>From</label>
            <input className="input" value={newFrom} onChange={(e) => setNewFrom(e.target.value)} />
          </div>

          <div className="field">
            <label>Time</label>
            <input className="input" value={newTime} onChange={(e) => setNewTime(e.target.value)} />
          </div>

          <div className="field">
            <label>Seats</label>
            <input type="number" min="1" className="input" value={newSeats} onChange={(e) => setNewSeats(Number(e.target.value))} />
          </div>

          <button className="action-btn primary" onClick={save}>Save</button>
          <button className="action-btn" onClick={() => setEditing(false)}>Cancel</button>
        </div>
      )}
    </div>
  );
}
