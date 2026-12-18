import { BrowserRouter } from "react-router";
import Layout from "./components/Layout";
import { AuthContextProvider } from "./components/contexts/AuthContext";

function App() {
  return (
    <AuthContextProvider>
      <BrowserRouter>
        <Layout />
    </BrowserRouter>
    </AuthContextProvider>
  )
}

export default App
