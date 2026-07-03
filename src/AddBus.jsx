import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function AddBus() {
  const navigate = useNavigate();
  const [bus, setBus] = useState({
  busNumber: "",
  busName: "",
  route: "",
  driver: "",
});

const handleChange = (e) => {
  setBus({
    ...bus,
    [e.target.name]: e.target.value,
  });
};

  const handleSave = async () => {
  try {
    await axios.post("http://localhost:5000/addbus", bus);

    alert("Bus Added Successfully");

    setBus({
      busNumber: "",
      busName: "",
      route: "",
      driver: "",
    });

  } catch (err) {
  console.log("ADD BUS ERROR:", err);
  console.log(err.response);
  alert("Error Adding Bus");
}
};  

return (
    <div
      style={{
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "450px",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#003366",
            marginBottom: "15px",
          }}
        >
          🚍 Add Bus
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "gray",
            marginBottom: "25px",
          }}
        >
          Enter Bus Information
        </p>

        <label
          style={{
            fontWeight: "bold",
            color: "#003366",
            display: "block",
            marginBottom: "5px",
          }}
        >
          Bus Number
        </label>

       <input
  type="text"
  name="busNumber"
  value={bus.busNumber}
  onChange={handleChange}
  placeholder="Enter Bus Number"
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    backgroundColor: "white",
    color: "black",
    boxSizing: "border-box",
  }}
/>

        <label
          style={{
            fontWeight: "bold",
            color: "#003366",
            display: "block",
            marginBottom: "5px",
          }}
        >
          Bus Name
        </label>

        <input
  type="text"
  name="busName"
  value={bus.busName}
  onChange={handleChange}
  placeholder="Enter Bus Name"
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    backgroundColor: "white",
    color: "black",
    boxSizing: "border-box",
  }}
/>

        <label
          style={{
            fontWeight: "bold",
            color: "#003366",
            display: "block",
            marginBottom: "5px",
          }}
        >
          Route
        </label>

        <input
  type="text"
  name="route"
  value={bus.route}
  onChange={handleChange}
  placeholder="Enter Route"
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    backgroundColor: "white",
    color: "black",
    boxSizing: "border-box",
  }}
/>

        <label
          style={{
            fontWeight: "bold",
            color: "#003366",
            display: "block",
            marginBottom: "5px",
          }}
        >
          Driver Name
        </label>

       <input
  type="text"
  name="driver"
  value={bus.driver}
  onChange={handleChange}
  placeholder="Enter Driver Name"
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    backgroundColor: "white",
    color: "black",
    boxSizing: "border-box",
  }}
/>

        <button
          onClick={handleSave}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Save Bus
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "12px",
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default AddBus;