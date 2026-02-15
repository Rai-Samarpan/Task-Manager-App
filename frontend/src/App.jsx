import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import AdminRoute from "./routes/AdminRoute.jsx";

import Login from "./pages/login.jsx";
import Register from "./pages/Register.jsx";
import TaskList from "./pages/TaskList.jsx";
import TaskCreate from "./pages/TaskCreate.jsx";
import TaskDetails from "./pages/TaskDetails.jsx";
import TaskEdit from "./pages/TaskEdit.jsx";
import Users from "./pages/Users.jsx";
import NotFound from "./pages/NotFound.jsx";

import { useAuth } from "./context/AuthContext.jsx";

function HomeRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to = {isAuthenticated ? "/tasks" : "/login"} replace />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container my-4">
        <Routes>
          {/* Public */}
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* NotFound explicit */}
          <Route path="/not-found" element={<NotFound />} />

          {/* Protected */}
          <Route element={<ProtectedRoute />}>
            <Route path="/tasks" element={<TaskList />} />
            <Route path="/tasks/create" element={<TaskCreate />} />
            <Route path="/tasks/:id" element={<TaskDetails />} />
            <Route path="/tasks/:id/edit" element={<TaskEdit />} />

            {/* Admin-only */}
            <Route element={<AdminRoute />}>
              <Route path="/users" element={<Users />} />
            </Route>
          </Route>

          {/* Wildcard */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}