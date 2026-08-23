import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { api } from "../lib/api.js";

export default function MasterNew() {
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const [serviceType, setServiceType] = useState("");
  const [rawDescription, setRawDescription] = useState("");
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!video) {
      setError("Iltimos, video tanlang");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("serviceType", serviceType);
      formData.append("rawDescription", rawDescription);
      formData.append("video", video);

      const token = await getToken();
      const profile = await api.createMaster(formData, token);
      navigate(`/masters/${profile._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container" style={{ paddingTop: "2rem", paddingBottom: "3rem", maxWidth: 560 }}>
      <h2>Usta profili yaratish</h2>
      <p>Video yuklang va ishingiz haqida qisqacha yozing — professional tavsif va teglarni AI o'zi yaratadi.</p>

      {error && <div className="error-box">{error}</div>}

      <form onSubmit={handleSubmit} className="card">
        <div className="field">
          <label htmlFor="serviceType">Xizmat turi</label>
          <input
            id="serviceType"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            placeholder="masalan: Elektrik"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="rawDescription">Ishingiz haqida qisqa tavsif</label>
          <textarea
            id="rawDescription"
            rows={4}
            value={rawDescription}
            onChange={(e) => setRawDescription(e.target.value)}
            placeholder="masalan: uy elektr simlarini almashtirdim, rozetka o'rnatdim"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="video">Video</label>
          <input
            id="video"
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0])}
            required
          />
        </div>

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Yaratilmoqda..." : "Profilni yaratish"}
        </button>
      </form>
    </div>
  );
}
