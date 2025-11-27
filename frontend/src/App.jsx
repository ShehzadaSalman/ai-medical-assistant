import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PatientDetails from "./pages/PatientDetails";
import CaseChat from "./pages/CaseChat";
import Register from "./pages/Register";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = (token, userData) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );

  return (
    <Router>
      <div className="min-h-screen bg-background text-text">
        <nav className="bg-surface border-b border-border">
          <div className="container flex justify-between items-center py-4">
            <h1 className="text-xl font-bold text-primary flex items-center gap-2">
              🩺 AI Medical Assistant
            </h1>
            {user && (
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted">Dr. {user.name}</span>
                <button
                  onClick={logout}
                  className="text-sm font-medium text-error hover:text-red-600"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>

        <main className="container py-8">
          <Routes>
            <Route
              path="/login"
              element={!user ? <Login onLogin={login} /> : <Navigate to="/" />}
            />
            <Route
              path="/register"
              element={
                !user ? <Register onLogin={login} /> : <Navigate to="/" />
              }
            />
            <Route
              path="/"
              element={user ? <Dashboard /> : <Navigate to="/login" />}
            />
            <Route
              path="/patients/:id"
              element={user ? <PatientDetails /> : <Navigate to="/login" />}
            />
            <Route
              path="/cases/:id"
              element={user ? <CaseChat /> : <Navigate to="/login" />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
