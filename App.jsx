import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

function App() {
  const [isAuth, setIsAuth] = useState(false);  // tracks login status

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={ isAuth ? <Dashboard /> : <Navigate to="/login" /> }
        />

        {/* Default route */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

// ---------------- Login Page ----------------
function Login({ setIsAuth }) {
  const handleLogin = () => {
    setIsAuth(true);              // on successful login
  };

  return (
    <div>
      <h2>Student Login</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

// ---------------- Dashboard Page ----------------
function Dashboard() {
  return <h1>Welcome to Student Dashboard</h1>;
}

export default App;