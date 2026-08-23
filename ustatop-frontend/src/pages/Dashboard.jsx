import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { useRole } from "../components/RoleGate.jsx";
import { api } from "../lib/api.js";
import MasterCard from "../components/MasterCard.jsx";

function MasterDashboard() {
  const { getToken } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        const data = await api.getMyOrders(token);
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [getToken]);

  if (loading) return <p>Yuklanmoqda...</p>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h2>Menga kelgan so'rovlar</h2>
        <Link to="/masters/new" className="btn">
          Profilni tahrirlash / yaratish
        </Link>
      </div>

      {error && <div className="error-box">{error}</div>}

      {!error && orders.length === 0 && (
        <div className="card">
          <p>Hozircha so'rovlar yo'q. Profilingiz yo'q bo'lsa, avval uni yarating.</p>
        </div>
      )}

      <div className="grid">
        {orders.map((order) => (
          <div className="card" key={order._id}>
            <h3>{order.client?.name}</h3>
            <p>Tel: {order.client?.phone || order.phone}</p>
            <p>{order.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientDashboard() {
  const { getToken } = useAuth();
  const [masters, setMasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        const data = await api.getMasters(token);
        setMasters(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [getToken]);

  if (loading) return <p>Yuklanmoqda...</p>;

  return (
    <div>
      <h2>Ustalar</h2>
      {error && <div className="error-box">{error}</div>}
      {!error && masters.length === 0 && <p>Hozircha ustalar mavjud emas.</p>}
      <div className="grid">
        {masters.map((m) => (
          <MasterCard master={m} key={m._id} />
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const role = useRole();

  return (
    <div className="container" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
      {role === "master" ? <MasterDashboard /> : <ClientDashboard />}
    </div>
  );
}
