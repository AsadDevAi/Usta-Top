import { useState } from "react";
import { SignedIn, SignedOut, SignInButton, useUser } from "@clerk/clerk-react";

export function useRole() {
  const { user } = useUser();
  return user?.unsafeMetadata?.role || null;
}

function RolePicker() {
  const { user } = useUser();
  const [saving, setSaving] = useState(false);

  async function pickRole(role) {
    setSaving(true);
    try {
      await user.update({ unsafeMetadata: { role } });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container" style={{ paddingTop: "3rem", maxWidth: 480 }}>
      <div className="card">
        <h2>Rolni tanlang</h2>
        <p>Davom etish uchun UstaTop'da qaysi sifatda ishtirok etishingizni tanlang.</p>
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
          <button className="btn" disabled={saving} onClick={() => pickRole("master")}>
            Men ustaman
          </button>
          <button className="btn btn-outline" disabled={saving} onClick={() => pickRole("client")}>
            Men mijozman
          </button>
        </div>
      </div>
    </div>
  );
}

export default function RoleGate({ children }) {
  const role = useRole();

  return (
    <>
      <SignedOut>
        <div className="container" style={{ paddingTop: "3rem", textAlign: "center" }}>
          <h2>Davom etish uchun kiring</h2>
          <SignInButton mode="modal">
            <button className="btn">Kirish</button>
          </SignInButton>
        </div>
      </SignedOut>
      <SignedIn>{role ? children : <RolePicker />}</SignedIn>
    </>
  );
}
