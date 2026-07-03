import { useNavigate } from "react-router-dom";

function Reports() {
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
        📊 Reports & Analytics
      </h1>

      <p style={{ color: "#666" }}>
        Transport Performance Summary
      </p>

      <div
        style={{
          width: "90%",
          margin: "30px auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
          gap: "20px",
        }}
      >
        <div style={{
          background:"white",
          padding:"20px",
          borderRadius:"12px",
          boxShadow:"0 2px 10px rgba(0,0,0,0.2)"
        }}>
          <h2 style={{color:"#2563eb"}}>25</h2>
          <p>Total Buses</p>
        </div>

        <div style={{
          background:"white",
          padding:"20px",
          borderRadius:"12px",
          boxShadow:"0 2px 10px rgba(0,0,0,0.2)"
        }}>
          <h2 style={{color:"#16a34a"}}>12</h2>
          <p>Active Routes</p>
        </div>

        <div style={{
          background:"white",
          padding:"20px",
          borderRadius:"12px",
          boxShadow:"0 2px 10px rgba(0,0,0,0.2)"
        }}>
          <h2 style={{color:"#dc2626"}}>350</h2>
          <p>Passengers Today</p>
        </div>

        <div style={{
          background:"white",
          padding:"20px",
          borderRadius:"12px",
          boxShadow:"0 2px 10px rgba(0,0,0,0.2)"
        }}>
          <h2 style={{color:"#f59e0b"}}>96%</h2>
          <p>On-Time Performance</p>
        </div>
      </div>

      <div
        style={{
          width:"90%",
          margin:"30px auto",
          background:"white",
          padding:"20px",
          borderRadius:"12px",
          boxShadow:"0 2px 10px rgba(0,0,0,0.2)",
          textAlign:"left"
        }}
      >
        <h2 style={{color:"#003366"}}>Today's Summary</h2>

        <p>✅ 25 buses are available.</p>
        <p>✅ 12 routes are active.</p>
        <p>✅ 350 passengers travelled today.</p>
        <p>✅ GPS monitoring is active.</p>
        <p>✅ No critical transport issues detected.</p>
      </div>

      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding:"12px 22px",
          background:"#2563eb",
          color:"white",
          border:"none",
          borderRadius:"8px",
          cursor:"pointer"
        }}
      >
        Back to Dashboard
      </button>

    </div>
  );
}

export default Reports;