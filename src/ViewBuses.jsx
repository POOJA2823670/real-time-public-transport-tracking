import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ViewBuses() {
  const navigate = useNavigate();

  const [buses, setBuses] = useState([]);
const [search, setSearch] = useState("");
  useEffect(() => {
    fetchBuses();
  }, []);

  const fetchBuses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/buses");
      setBuses(res.data);
    } catch (err) {
      console.log(err);
      alert("Error Fetching Bus Data");
    }
  };

  const deleteBus = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/deletebus/${id}`);

      alert("Bus Deleted Successfully");

      fetchBuses();
    } catch (err) {
      console.log(err);
      alert("Error Deleting Bus");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
        padding: "30px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#003366" }}>🚍 View Buses</h1>

      <p style={{ color: "gray" }}>
        Bus Details from MongoDB Database
      </p>
<div style={{ marginBottom: "20px" }}>
  <input
    type="text"
    placeholder="Search Bus..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "300px",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid gray",
    }}
  />
</div>
      <table
        style={{
          margin: "auto",
          borderCollapse: "collapse",
          width: "90%",
          backgroundColor: "white",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
          marginTop: "30px",
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor: "#2563eb",
              color: "white",
            }}
          >
            <th style={{ padding: "12px" }}>Bus Number</th>
            <th style={{ padding: "12px" }}>Bus Name</th>
            <th style={{ padding: "12px" }}>Route</th>
            <th style={{ padding: "12px" }}>Driver Name</th>
            <th style={{ padding: "12px" }}>Action</th>
          </tr>
        </thead>

        <tbody>
          {buses.length > 0 ? (
           buses
  .filter(
    (bus) =>
      bus.busNumber.toLowerCase().includes(search.toLowerCase()) ||
      bus.busName.toLowerCase().includes(search.toLowerCase())
  )
  .map((bus) => (
              <tr key={bus._id}>
                <td style={{ padding: "12px" }}>{bus.busNumber}</td>
                <td style={{ padding: "12px" }}>{bus.busName}</td>
                <td style={{ padding: "12px" }}>{bus.route}</td>
                <td style={{ padding: "12px" }}>{bus.driver}</td>

                
                <td style={{ padding: "12px" }}>
  <button
    onClick={() => navigate(`/editbus/${bus._id}`)}
    style={{
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      padding: "8px 15px",
      borderRadius: "5px",
      cursor: "pointer",
      marginRight: "8px",
    }}
  >
    Edit
  </button>

  <button
    onClick={() => deleteBus(bus._id)}
    style={{
      backgroundColor: "#dc3545",
      color: "white",
      border: "none",
      padding: "8px 15px",
      borderRadius: "5px",
      cursor: "pointer",
    }}
  >
    Delete
  </button>
</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                style={{
                  padding: "20px",
                  color: "red",
                  fontWeight: "bold",
                }}
              >
                No Bus Records Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <button
        onClick={() => navigate("/dashboard")}
        style={{
          marginTop: "25px",
          padding: "12px 20px",
          backgroundColor: "#6c757d",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Back to Dashboard
      </button>
    </div>
  );
}

export default ViewBuses;