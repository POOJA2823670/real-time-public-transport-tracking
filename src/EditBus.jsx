import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditBus() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [bus, setBus] = useState({
    busNumber: "",
    busName: "",
    route: "",
    driver: "",
  });

  useEffect(() => {
    fetchBus();
  }, []);

  const fetchBus = async () => {
    try {
      const res = await axios.get("http://localhost:5000/buses");

      const selectedBus = res.data.find((item) => item._id === id);

      if (selectedBus) {
        setBus(selectedBus);
      }
    } catch (err) {
      console.log(err);
      alert("Error Loading Bus");
    }
  };

  const handleChange = (e) => {
    setBus({
      ...bus,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/updatebus/${id}`, bus);

      alert("Bus Updated Successfully");

      navigate("/viewbuses");
    } catch (err) {
      console.log(err);
      alert("Error Updating Bus");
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
            marginBottom: "20px",
          }}
        >
          ✏️ Edit Bus
        </h1>

        <input
          type="text"
          name="busNumber"
          value={bus.busNumber}
          onChange={handleChange}
          placeholder="Bus Number"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        />

        <input
          type="text"
          name="busName"
          value={bus.busName}
          onChange={handleChange}
          placeholder="Bus Name"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        />

        <input
          type="text"
          name="route"
          value={bus.route}
          onChange={handleChange}
          placeholder="Route"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        />

        <input
          type="text"
          name="driver"
          value={bus.driver}
          onChange={handleChange}
          placeholder="Driver Name"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handleUpdate}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Update Bus
        </button>

        <button
          onClick={() => navigate("/viewbuses")}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "10px",
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default EditBus;