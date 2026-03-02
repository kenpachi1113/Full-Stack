"use client";
import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
    if (session?.user) {
      fetch("/api/profile").then(r => r.json()).then(data => {
        setName(data.name || "");
        setAge(data.age || "");
        setBio(data.bio || "");
      });
    }
  }, [session, status]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, bio }),
    });
    setSaving(false);
    setMsg(res.ok ? "Saved!" : "Error saving");
  }

  if (status === "loading") return <div className="p-8" style={{ color: "var(--color-text)" }}>Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: "var(--color-text)" }}>👤 Profile</h1>
          <p className="mt-1" style={{ color: "var(--color-text-muted)" }}>
            Logged in as <span style={{ color: "var(--color-primary)" }}>{session?.user?.email}</span>
          </p>
        </div>
        <button onClick={() => signOut({ callbackUrl: "/auth/login" })}
          className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
          style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}
        >
          Sign Out
        </button>
      </div>

      <div className="max-w-xl p-8 rounded-xl" style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}>
        {session?.user?.image && (
          <img src={session.user.image} alt="avatar" className="w-16 h-16 rounded-full mb-6" />
        )}
        <form onSubmit={handleSave} className="flex flex-col gap-5">
          {msg && (
            <div className="p-3 rounded-lg text-sm" style={{ background: msg === "Saved!" ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)", color: msg === "Saved!" ? "#22c55e" : "#ef4444" }}>
              {msg}
            </div>
          )}
          {[
            { label: "Name", value: name, set: setName, type: "text" },
            { label: "Age", value: age, set: setAge, type: "number" },
            { label: "Bio", value: bio, set: setBio, type: "text" },
          ].map(({ label, value, set, type }) => (
            <div key={label}>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>{label}</label>
              <input type={type} value={value} onChange={(e) => set(e.target.value)}
                className="w-full px-4 py-3 rounded-lg outline-none text-sm"
                style={{ background: "var(--color-bg)", border: "1px solid var(--color-border)", color: "var(--color-text)" }}
              />
            </div>
          ))}
          <button type="submit" disabled={saving}
            className="py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ background: "var(--color-primary)" }}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
