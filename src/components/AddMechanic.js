import React, { useState } from "react";
import axios from "axios";

function AddMechanic() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    service: "",
    experience: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/mechanics/add", form);

    alert("Mechanic Added!");
  };

  return (
    <div>
      <h2>Add Mechanic</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} /><br/>

        <input name="phone" placeholder="Phone" onChange={handleChange} /><br/>

        <input name="location" placeholder="Location" onChange={handleChange} /><br/>

        <input name="service" placeholder="Service" onChange={handleChange} /><br/>

        <input name="experience" placeholder="Experience" onChange={handleChange} /><br/>

        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddMechanic;