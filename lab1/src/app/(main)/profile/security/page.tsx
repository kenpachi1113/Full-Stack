export default function ProfileSecurityPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--color-text)" }}>
        🔒 Security
      </h1>
      <p className="mb-8" style={{ color: "var(--color-text-muted)" }}>
        Manage your password and account security.
      </p>

      <div
        className="max-w-xl p-8 rounded-xl"
        style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}
      >
        <div className="flex flex-col gap-5">
          {[
            { label: "Current Password", placeholder: "••••••••" },
            { label: "New Password", placeholder: "••••••••" },
            { label: "Confirm New Password", placeholder: "••••••••" },
          ].map(({ label, placeholder }) => (
            <div key={label}>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>
                {label}
              </label>
              <input
                type="password"
                placeholder={placeholder}
                className="w-full px-4 py-3 rounded-lg outline-none text-sm"
                style={{
                  background: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text)",
                }}
              />
            </div>
          ))}
          <button
            className="py-3 rounded-lg font-semibold text-white mt-2 hover:opacity-90 transition-all"
            style={{ background: "var(--color-accent)" }}
          >
            Update Password
          </button>
        </div>

        <div
          className="mt-8 p-5 rounded-xl"
          style={{ background: "rgba(217,70,239,0.08)", border: "1px solid rgba(217,70,239,0.2)" }}
        >
          <h3 className="font-semibold mb-1" style={{ color: "var(--color-accent)" }}>
            ⚠️ Danger Zone
          </h3>
          <p className="text-sm mb-4" style={{ color: "var(--color-text-muted)" }}>
            Once you delete your account, there is no going back.
          </p>
          <button className="text-sm font-semibold px-4 py-2 rounded-lg transition-all hover:opacity-80" style={{ background: "rgba(239,68,68,0.15)", color: "#ef4444" }}>
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
