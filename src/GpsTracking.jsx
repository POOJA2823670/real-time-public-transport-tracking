import { useNavigate } from "react-router-dom";
import { GoogleMap, Marker, LoadScript } from "@react-google-maps/api";

function GpsTracking() {
  const navigate = useNavigate();
const mapContainerStyle = {
  width: "90%",
  height: "450px",
  margin: "30px auto",
  borderRadius: "12px",
};

const center = {
  lat: 13.0827,
  lng: 80.2707,
};

const busLocation = {
  lat: 13.0827,
  lng: 80.2707,
};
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
        📍 GPS Tracking
      </h1>

      <p style={{ color: "#666" }}>
        Live Bus Location Monitoring (Demo)
      </p>

<LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
  <GoogleMap
    mapContainerStyle={mapContainerStyle}
    center={center}
    zoom={14}
  >
    <Marker position={busLocation} />
  </GoogleMap>
</LoadScript>
      <div
        style={{
          backgroundColor: "white",
          width: "90%",
          margin: "20px auto",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ color: "#003366" }}>Bus Location Status</h2>

        <p>🟢 TN01 - Bus Stand</p>
        <p>🟢 TN02 - Main Market</p>
        <p>🟡 TN03 - Railway Station</p>
      </div>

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

export default GpsTracking;