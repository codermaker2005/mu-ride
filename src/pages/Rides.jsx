import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { RidesContext } from "../context/RidesContext";
import RideCard from "../components/RideCard";
import RideForm from "../components/RideForm";

export default function Rides() {
  const { user } = useContext(AuthContext);
  const { rides, addRide, deleteRide, editRide } = useContext(RidesContext);
  const [search, setSearch] = useState("");

  const filtered = rides.filter((r) => {
    const txt = search.toLowerCase();
    return (
      r.from.toLowerCase().includes(txt) ||
      r.driver.toLowerCase().includes(txt) ||
      r.time.toLowerCase().includes(txt)
    );
  });

  return (
    <div className="container">
      <div className="page-header">
        <div className="page-title">Available Rides</div>
        <div style={{ color: "var(--muted)" }}>{filtered.length} results</div>
      </div>

      {user?.role === "student" && <RideForm addRide={addRide} />}

      <input
        className="input"
        placeholder="Search rides..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      {filtered.map((r) => (
        <RideCard key={r.id} ride={r} currentUser={user} onDelete={deleteRide} onEdit={editRide} />
      ))}
    </div>
  );
}
