import { useNavigate } from "react-router-dom";

function PassengerInfo() {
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
        👥 Passenger Information
      </h1>

      <p style={{ color: "#666" }}>
        Passenger Details for Transport Management
      </p>

      <table
        style={{
          width: "95%",
          margin: "30px auto",
          borderCollapse: "collapse",
          backgroundColor: "white",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#2563eb", color: "white" }}>
            <th style={{ padding: "12px" }}>Passenger ID</th>
            <th>Name</th>
            <th>Bus No</th>
            <th>Destination</th>
            <th>Contact</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={{ padding: "12px" }}>P001</td>
            <td>Ragul</td>
            <td>TN01</td>
            <td>Railway Station</td>
            <td>9876543210</td>
          </tr>

          <tr>
            <td style={{ padding: "12px" }}>P002</td>
            <td>Pooja</td>
            <td>TN02</td>
            <td>Main Market</td>
            <td>9876543211</td>
          </tr>

          <tr>
            <td style={{ padding: "12px" }}>P003</td>
            <td>lakshya</td>
            <td>TN03</td>
            <td>Bus Stand</td>
            <td>9876543212</td>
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

export default PassengerInfo;