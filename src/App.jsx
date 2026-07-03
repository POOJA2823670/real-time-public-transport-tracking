import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import AddBus from "./AddBus";
import ViewBuses from "./ViewBuses";
import TrackBus from "./TrackBus";
import RouteDetails from "./RouteDetails";
import BusSchedule from "./BusSchedule";
import PassengerInfo from "./PassengerInfo";
import GpsTracking from "./GpsTracking";
import Reports from "./Reports";
import EditBus from "./EditBus";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/addbus" element={<AddBus />} />
        <Route path="/viewbuses" element={<ViewBuses />} />
        <Route path="/trackbus" element={<TrackBus />} />
        <Route path="/routedetails" element={<RouteDetails />} />
        <Route path="/schedule" element={<BusSchedule />} />
        <Route path="/passengers" element={<PassengerInfo />} />
        <Route path="/gps" element={<GpsTracking />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/editbus/:id" element={<EditBus />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;