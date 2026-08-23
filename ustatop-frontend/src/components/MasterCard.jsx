import { Link } from "react-router-dom";

export default function MasterCard({ master }) {
  return (
    <Link to={`/masters/${master._id}`} className="card" style={{ textDecoration: "none", display: "block" }}>
      <video
        src={master.videoUrl}
        style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 4, marginBottom: "0.75rem" }}
        muted
      />
      <h3 style={{ color: "var(--text)" }}>{master.user?.name}</h3>
      <p style={{ fontSize: "0.9rem" }}>{master.serviceType}</p>
      <p style={{ fontSize: "0.85rem" }}>{master.aiDescription}</p>
      <div>
        {master.tags?.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
