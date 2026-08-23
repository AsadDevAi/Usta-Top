import { Link } from "react-router-dom";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      style={{
        borderBottom: "2px solid var(--border)",
        background: "var(--bg-elevated)",
      }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}
      >
        <Link to="/" style={{ textDecoration: "none" }}>
          <h1 style={{ margin: 0, fontSize: "1.5rem", color: "var(--text)" }}>
            Usta<span style={{ color: "var(--accent)" }}>Top</span>
          </h1>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <button
            className="btn btn-outline"
            onClick={toggleTheme}
            aria-label="Rejimni almashtirish"
            style={{ padding: "0.5rem 0.75rem" }}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>

          <SignedIn>
            <Link to="/dashboard" className="btn btn-outline">
              Dashboard
            </Link>
            <UserButton />
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="btn">Kirish</button>
            </SignInButton>
          </SignedOut>
        </div>
      </div>
    </header>
  );
}
