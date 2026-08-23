import { Link } from "react-router-dom";
import { SignedIn, SignedOut, SignInButton } from "@clerk/clerk-react";

export default function Landing() {
  return (
    <div className="container" style={{ paddingTop: "4rem", paddingBottom: "4rem" }}>
      <h1 style={{ fontSize: "3rem", maxWidth: 700 }}>
        Sizning mahoratingiz — <span style={{ color: "var(--accent)" }}>ko'nikma pasporti</span>ga aylanadi
      </h1>
      <p style={{ fontSize: "1.1rem", maxWidth: 600 }}>
        Elektrik, santexnik va boshqa hunarmandlar uchun an'anaviy CV ishlamaydi. UstaTop'da video-portfolio va AI
        tomonidan yaratilgan professional tavsif orqali mijozlarga o'z mahoratingizni ko'rsating.
      </p>

      <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
        <SignedOut>
          <SignInButton mode="modal">
            <button className="btn">Boshlash</button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <Link to="/dashboard" className="btn">
            Dashboardga o'tish
          </Link>
        </SignedIn>
      </div>

      <div className="grid" style={{ marginTop: "3rem" }}>
        <div className="card">
          <h3>Video-portfolio</h3>
          <p>Ishingizni video orqali ko'rsating — so'zdan ko'ra ishonchliroq.</p>
        </div>
        <div className="card">
          <h3>AI tavsif</h3>
          <p>Xom tavsifingizni Gemini professional matn va xizmat teglariga aylantiradi.</p>
        </div>
        <div className="card">
          <h3>To'g'ridan-to'g'ri so'rov</h3>
          <p>Mijozlar sizga bevosita buyurtma so'rovi yuboradi.</p>
        </div>
      </div>
    </div>
  );
}
