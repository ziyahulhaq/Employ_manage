import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
// import AdminDashboard from "./pages/AdminDashboard";
import Pages from "./components/Pages";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Navigate to="/admin-dashboard" />}></Route> */}
          <Route path="/" element={<Login />}></Route>
          <Route path="/admin" element={<Pages />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
