import React, { useEffect, useState } from "react";
import axios from "axios";

function MechanicList() {
  const [mechanics, setMechanics] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/mechanics/all")
      .then(res => setMechanics(res.data));
  }, []);

  return (
    <div>
      <h2>Mechanics List</h2>

      {mechanics.map((m) => (
        <div key={m._id}>
          <p>{m.name} - {m.service} - {m.location}</p>
        </div>
      ))}
    </div>
  );
}

export default MechanicList;