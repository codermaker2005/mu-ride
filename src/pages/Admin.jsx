import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { RidesContext } from "../context/RidesContext";

export default function Admin() {
  const { user } = useContext(AuthContext);
  const { rides, deleteRide, toggleApproval } = useContext(RidesContext);

  if (!user || user.role !== "admin") {
    return <div className="container"><div className="card">Access Denied</div></div>;
  }

  return (
    <div className="container">
      <h2 className="page-title">Admin Dashboard</h2>

      {rides.map((r) => (
        <div className="card" key={r.id} style={{ marginBottom: 12 }}>
          <h3>{r.from} → {r.to}</h3>
          <p><strong>Driver:</strong> {r.driver}</p>
          <p><strong>Time:</strong> {r.time}</p>
          <p><strong>Seats:</strong> {r.seats}</p>
          <p><strong>Status:</strong> {r.approved ? "Approved" : "Pending"}</p>

          <button className="action-btn" onClick={() => toggleApproval(r.id)}>
            {r.approved ? "Unapprove" : "Approve"}
          </button>

          <button className="action-btn destructive" onClick={() => deleteRide(r.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
