import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { api } from "../lib/api.js";
import { useRole } from "../components/RoleGate.jsx";

function OrderForm({ masterId }) {
  const { getToken } = useAuth();
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const token = await getToken();
      await api.createOrder(masterId, { message, phone }, token);
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (sent) return <div className="card">So'rovingiz yuborildi. Usta siz bilan bog'lanadi.</div>;

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>So'rov yuborish</h3>
      {error && <div className="error-box">{error}</div>}
      <div className="field">
        <label htmlFor="phone">Telefon raqamingiz</label>
        <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      </div>
      <div className="field">
        <label htmlFor="message">Xabar</label>
        <textarea id="message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} required />
      </div>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Yuborilmoqda..." : "Yuborish"}
      </button>
    </form>
  );
}

export default function MasterDetail() {
  const { id } = useParams();
  const { getToken } = useAuth();
  const role = useRole();
  const [master, setMaster] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        const data = await api.getMaster(id, token);
        setMaster(data);
      } catch (err) {
        setError(err.message);
      }
    })();
  }, [id, getToken]);

  if (error) return <div className="container" style={{ paddingTop: "2rem" }}><div className="error-box">{error}</div></div>;
  if (!master) return <div className="container" style={{ paddingTop: "2rem" }}><p>Yuklanmoqda...</p></div>;

  return (
    <div className="container" style={{ paddingTop: "2rem", paddingBottom: "3rem", maxWidth: 700 }}>
      <video src={master.videoUrl} controls style={{ width: "100%", borderRadius: 8, marginBottom: "1.5rem" }} />
      <h2>{master.user?.name}</h2>
      <p style={{ fontWeight: 600, color: "var(--text)" }}>{master.serviceType}</p>
      <p>{master.aiDescription}</p>
      <div style={{ marginBottom: "1.5rem" }}>
        {master.tags?.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      {role === "client" && <OrderForm masterId={master._id} />}
    </div>
  );
}
