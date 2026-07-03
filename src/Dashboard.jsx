import { useNavigate } from "react-router-dom";

function Dashboard() {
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
        🚍 Smart Transit Dashboard
      </h1>

      <p style={{ color: "#666", marginBottom: "30px" }}>
        Real-Time Public Transport Tracking System for Small Cities
      </p>

      <h3>Welcome Admin</h3>

      {/* Statistics Cards */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            width: "180px",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ color: "#007bff", fontSize: "38px" }}>25</h2>
          <p>Total Buses</p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            width: "180px",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ color: "#28a745", fontSize: "38px" }}>12</h2>
          <p>Active Routes</p>
        </div>

        <div
          style={{
            backgroundColor: "white",
            width: "180px",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          <h2 style={{ color: "#dc3545", fontSize: "38px" }}>350</h2>
          <p>Passengers</p>
        </div>
      </div>

      {/* Dashboard Buttons */}

      <div style={{ marginTop: "40px" }}>
        <button
          onClick={() => navigate("/addbus")}
          style={{
            width: "220px",
            padding: "12px",
            margin: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🚍 Add Bus
        </button>

        <button
          onClick={() => navigate("/viewbuses")}
          style={{
            width: "220px",
            padding: "12px",
            margin: "10px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          📋 View Buses
        </button>

        <br />

        <button
          onClick={() => navigate("/trackbus")}
          style={{
            width: "220px",
            padding: "12px",
            margin: "10px",
            backgroundColor: "#17a2b8",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          📍 Track Bus
        </button>

        <button
          onClick={() => navigate("/routedetails")}
          style={{
            width: "220px",
            padding: "12px",
            margin: "10px",
            backgroundColor: "#6f42c1",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🛣 Route Details
        </button>
        <button
  onClick={() => navigate("/schedule")}
  style={{
    width: "220px",
    padding: "12px",
    margin: "10px",
    backgroundColor: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  🕒 Bus Schedule
</button>
<button
  onClick={() => navigate("/passengers")}
  style={{
    width: "220px",
    padding: "12px",
    margin: "10px",
    backgroundColor: "#0ea5e9",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  👥 Passenger Info
</button>
<button
  onClick={() => navigate("/gps")}
  style={{
    width: "220px",
    padding: "12px",
    margin: "10px",
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  📍 GPS Tracking
</button>
<button
  onClick={() => navigate("/reports")}
  style={{
    width: "220px",
    padding: "12px",
    margin: "10px",
    backgroundColor: "#f97316",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  📊 Reports
</button>
      </div>

      {/* System Status */}

      <div
        style={{
          marginTop: "40px",
          backgroundColor: "white",
          width: "80%",
          marginLeft: "auto",
          marginRight: "auto",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ color: "#003366" }}>
          📊 System Status
        </h2>

        <p>🟢 GPS Tracking : Active</p>
        <p>🟢 Server Status : Online</p>
        <p>🟢 Bus Monitoring : Running</p>
        <p>🟢 Passenger Updates : Available</p>
      </div>

      {/* Recent Activity */}

      <div
        style={{
          marginTop: "30px",
          backgroundColor: "white",
          width: "80%",
          marginLeft: "auto",
          marginRight: "auto",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ color: "#003366" }}>
          🚍 Recent Activity
        </h2>

        <p>Bus TN01 Location Updated</p>
        <p>New Route Added Successfully</p>
        <p>Passenger Tracking Data Refreshed</p>
        <p>Transport Monitoring Active</p>
      </div>
{/* Live Bus Status */}

<div
  style={{
    marginTop: "30px",
    backgroundColor: "white",
    width: "80%",
    marginLeft: "auto",
    marginRight: "auto",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
  }}
>

<h2 style={{ color:"#003366" }}>
🚌 Live Bus Status
</h2>

<table
style={{
width:"100%",
borderCollapse:"collapse",
marginTop:"20px"
}}
>

<thead>

<tr
style={{
background:"#2563eb",
color:"white"
}}
>

<th style={{padding:"10px"}}>Bus</th>
<th>Status</th>
<th>Location</th>
<th>Updated</th>

</tr>

</thead>

<tbody>

<tr>

<td>TN01</td>
<td style={{color:"green"}}>Running</td>
<td>Bus Stand</td>
<td>10:30 AM</td>

</tr>

<tr>

<td>TN02</td>
<td style={{color:"orange"}}>Delayed</td>
<td>Main Market</td>
<td>10:28 AM</td>

</tr>

<tr>

<td>TN03</td>
<td style={{color:"red"}}>Offline</td>
<td>Depot</td>
<td>09:50 AM</td>

</tr>

</tbody>

</table>

</div>
{/* Notifications */}

<div
style={{
marginTop:"30px",
background:"white",
width:"80%",
marginLeft:"auto",
marginRight:"auto",
padding:"20px",
borderRadius:"12px",
boxShadow:"0px 2px 10px rgba(0,0,0,0.2)"
}}
>

<h2 style={{color:"#003366"}}>
🔔 Notifications
</h2>

<ul
style={{
textAlign:"left",
lineHeight:"35px",
fontSize:"17px"
}}
>

<li>TN01 reached Railway Station.</li>

<li>New route added successfully.</li>

<li>GPS connection active.</li>

<li>Server synchronized successfully.</li>

<li>Passenger data updated.</li>

</ul>

</div>
      {/* Logout */}

      <div style={{ marginTop: "30px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            width: "220px",
            padding: "12px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;