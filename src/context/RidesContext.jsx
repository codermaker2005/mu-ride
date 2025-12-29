import { createContext, useState } from "react";

export const RidesContext = createContext();

export function RidesProvider({ children }) {
  const [rides, setRides] = useState([
    { id: 1, from: "Saida", to: "MU", time: "7:00 AM", seats: 3, driver: "Ali", approved: true },
    { id: 2, from: "Tripoli", to: "MU", time: "6:30 AM", seats: 1, driver: "Jawad", approved: false },
    { id: 3, from: "Beqaa", to: "MU", time: "8:00 AM", seats: 2, driver: "Hassan", approved: true },
  ]);

  const addRide = (ride) => setRides([...rides, ride]);
  const deleteRide = (id) => setRides(rides.filter(r => r.id !== id));
  const editRide = (id, updated) => setRides(rides.map(r => r.id === id ? updated : r));
  const toggleApproval = (id) =>
    setRides(rides.map(r => r.id === id ? { ...r, approved: !r.approved } : r));

  return (
    <RidesContext.Provider value={{ rides, addRide, deleteRide, editRide, toggleApproval }}>
      {children}
    </RidesContext.Provider>
  );
}
