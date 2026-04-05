import { BrowserRouter as Router, Routes, Route ,Link} from "react-router-dom";
import Home from "./pages/Home";
import Electrician from "./pages/Electrician";
import Plumber from "./pages/Plumber";
import Bookings from "./pages/Bookings";

function App() {
  return (
    <Router>
      {/* 🔥 NAVBAR */}
      <div className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="font-bold">HELPIFY</h1>
        <div className="space-x-4">
          <Link to="/">Home</Link>
          <Link to="/bookings">Bookings</Link>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/electrician" element={<Electrician />} />
        <Route path="/plumber" element={<Plumber />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </Router>
  );
}

export default App;