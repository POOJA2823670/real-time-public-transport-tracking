import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        backgroundColor: "#f4f6f9",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "400px",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#003366",
            marginBottom: "20px",
            fontSize: "32px",
          }}
        >
          🚍 Transport Tracker
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "gray",
            marginBottom: "35px",
            fontSize: "16px",
          }}
        >
          Real-Time Public Transport Tracking System
        </p>

        <label
          style={{
            fontWeight: "bold",
            color: "#003366",
            display: "block",
            marginBottom: "5px",
          }}
        >
          Username
        </label>

        <input
          type="text"
          placeholder="Enter Username"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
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
          Password
        </label>

        <input
          type="password"
          placeholder="Enter Password"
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
          onClick={() => navigate("/dashboard")}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;