import { useNavigate } from "react-router-dom";

function TrackBus() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
        padding: "30px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#003366" }}>
        📍 Track Bus
      </h1>

      <p style={{ color: "gray" }}>
        Real-Time Bus Location Tracking
      </p>

      <div
        style={{
          backgroundColor: "white",
          width: "500px",
          margin: "30px auto",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ color: "#007bff" }}>Bus TN01</h2>

        <p><b>Bus Name:</b> City Express</p>
        <p><b>Current Location:</b> Kallakurichi Bus Stand</p>
        <p><b>Status:</b> On Route 🟢</p>
        <p><b>Next Stop:</b> Railway Station</p>
      </div>

      <button
        onClick={() => navigate("/dashboard")}
        style={{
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

export default TrackBus;