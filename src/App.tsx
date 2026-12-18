import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import { AuthContextProvider } from "./components/contexts/AuthContext";
import GuestRoute from "./components/GuestRoute";
import Login from "./components/pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthContextProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
          </Route>
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Layout />} />
          </Route>
        </Routes>
    </BrowserRouter>
    </AuthContextProvider>
  )
}

export default App
