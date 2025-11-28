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

        {/* Default page */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

// ---------------- Login Page ----------------
function Login({ setIsAuth }) {
  const handleLogin = () => {
    setIsAuth(true);  // login success
  };

  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <h2>Student Login</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

// ---------------- Dashboard Page ----------------
function Dashboard() {
  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <h1>Welcome to Student Dashboard</h1>
    </div>
  );
}

export default App;
