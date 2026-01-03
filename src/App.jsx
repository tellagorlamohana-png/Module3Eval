import { Routes, Route } from "react-router-dom";
import LOgin from "./pages/Login";
import AdminDashboard from "./routes/protectedRoute";
import customerDashboard from "./toutes/protectedRoute";
import protectedRoute from "./routes/protectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login/>}
      <Route 
      path="/admin/dashboard"
      element={
        <protectedRouterole="admin">
        <AdminDashboard/>
        </protectedRoute>
      }
      />
      <Route
      path="/customers/dashboard"
      element={
        <protectedRouterole="customer">
        <customerDashboard/>
        </protectedRoute>
      }

         />
      
    </Routes>

  );
}

export default App;