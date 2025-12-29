import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { RidesContext } from "../context/RidesContext";
import RideCard from "../components/RideCard";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const { rides, deleteRide, editRide } = useContext(RidesContext);

  if (!user) return <div className="container"><div className="card">Please log in.</div></div>;

  const myRides = rides.filter(r => r.driver === user.name);

  return (
    <div className="container">
      <h2 className="page-title">My Profile</h2>

      <div className="card" style={{ maxWidth: 450, marginBottom: 20 }}>
        <h3>{user.name}</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>

        <button className="btn btn-primary" onClick={logout}>Logout</button>
      </div>

      <h3>My Rides</h3>

      {myRides.map((r) => (
        <RideCard key={r.id} ride={r} currentUser={user} onDelete={deleteRide} onEdit={editRide} />
      ))}

      {!myRides.length && <div className="card">You haven't created any rides yet.</div>}
    </div>
  );
}
