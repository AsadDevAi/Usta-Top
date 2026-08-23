import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import RoleGate from "./components/RoleGate.jsx";
import Landing from "./pages/Landing.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MasterNew from "./pages/MasterNew.jsx";
import MasterDetail from "./pages/MasterDetail.jsx";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/dashboard"
          element={
            <RoleGate>
              <Dashboard />
            </RoleGate>
          }
        />
        <Route
          path="/masters/new"
          element={
            <RoleGate>
              <MasterNew />
            </RoleGate>
          }
        />
        <Route
          path="/masters/:id"
          element={
            <RoleGate>
              <MasterDetail />
            </RoleGate>
          }
        />
      </Routes>
    </>
  );
}
