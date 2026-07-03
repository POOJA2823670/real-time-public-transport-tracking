import { useNavigate } from "react-router-dom";

function BusSchedule() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
        padding: "30px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#003366" }}>
        🕒 Bus Schedule
      </h1>

      <p style={{ color: "#666" }}>
        Daily Bus Timetable
      </p>

      <table
        style={{
          width: "90%",
          margin: "30px auto",
          borderCollapse: "collapse",
          backgroundColor: "white",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#2563eb", color: "white" }}>
            <th style={{ padding: "12px" }}>Bus No</th>
            <th>Bus Name</th>
            <th>Departure</th>
            <th>Arrival</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ padding: "12px" }}>TN01</td>
            <td>City Express</td>
            <td>08:00 AM</td>
            <td>08:45 AM</td>
          </tr>

          <tr>
            <td style={{ padding: "12px" }}>TN02</td>
            <td>Town Rider</td>
            <td>09:30 AM</td>
            <td>10:20 AM</td>
          </tr>

          <tr>
            <td style={{ padding: "12px" }}>TN03</td>
            <td>Green Line</td>
            <td>11:00 AM</td>
            <td>11:50 AM</td>
          </tr>
        </tbody>
      </table>

      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "12px 20px",
          backgroundColor: "#2563eb",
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

export default BusSchedule;