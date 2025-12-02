import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/leads";

export default function LandingPage() {
  const [data, setData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, data);
    alert("Form submitted & saved to MongoDB!");
    setData({ name: "", email: "", message: "" });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>HappyFeet Landing Page</h1>
      <p>Fill the form below, the data will be saved in MongoDB.</p>

      <form onSubmit={handleSubmit}>
        <input
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
          placeholder="Name"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

        <input
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
          placeholder="Email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <textarea
          style={{ display: "block", marginBottom: "10px", padding: "8px" }}
          placeholder="Message"
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
        />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "black",
            color: "white",
            cursor: "pointer"
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
