import React from "react";
import AddMechanic from "./components/AddMechanic";
import MechanicList from "./components/MechanicList";

function App() {
  return (
    <div>
      <h1>Mechanic Finder</h1>
      <AddMechanic />
      <hr />
      <MechanicList />
    </div>
  );
}

export default App;