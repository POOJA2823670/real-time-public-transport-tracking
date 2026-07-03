import { useNavigate } from "react-router-dom";

function RouteDetails() {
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
        🛣 Route Details
      </h1>

      <p style={{ color: "gray" }}>
        Bus Route Information
      </p>

      <div
        style={{
          backgroundColor: "white",
          width: "600px",
          margin: "30px auto",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
          textAlign: "left",
        }}
      >
        <h2 style={{ color: "#007bff" }}>TN01 - City Express</h2>

        <p><b>Start Point:</b> Kallakurichi Bus Stand</p>
        <p><b>Route:</b> Kallakurichi → Chinnasalem → Railway Station</p>
        <p><b>Destination:</b> Railway Station</p>
        <p><b>Total Stops:</b> 8</p>
        <p><b>Distance:</b> 18 KM</p>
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

export default RouteDetails;