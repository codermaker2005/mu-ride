import { useParams } from "react-router-dom";
import { useContext } from "react";
import { RidesContext } from "../context/RidesContext";

export default function RideDetails() {
  const { id } = useParams();
  const { rides } = useContext(RidesContext);
  const ride = rides.find((r) => r.id === Number(id));

  if (!ride) return <div className="container"><div className="card">Ride not found.</div></div>;

  return (
    <div className="container">
      <h2 className="page-title">Ride Details</h2>

      <div className="card">
        <h3>{ride.from} → {ride.to}</h3>
        <p><strong>Driver:</strong> {ride.driver}</p>
        <p><strong>Time:</strong> {ride.time}</p>
        <p><strong>Seats:</strong> {ride.seats}</p>
        <p><strong>Status:</strong> {ride.approved ? "Approved" : "Pending"}</p>
      </div>
    </div>
  );
}
