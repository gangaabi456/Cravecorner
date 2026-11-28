import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import { AuthProvider, useAuth } from "./Services/AuthContext";
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import About from "./Pages/About";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import AddFood from "./Pages/AddFood";
import EditFood from "./Pages/EditFood";

// Only admins can open the add / edit pages
function RequireAdmin({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!user.is_admin) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/add-food" element={<RequireAdmin><AddFood /></RequireAdmin>} />
        <Route path="/edit-food/:id" element={<RequireAdmin><EditFood /></RequireAdmin>} />
      </Routes>
    </AuthProvider>
  );
}