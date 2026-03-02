export default function ProfileSettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--color-text)" }}>
        ⚙️ Profile Settings
      </h1>
      <p className="mb-8" style={{ color: "var(--color-text-muted)" }}>
        Manage your personal information.
      </p>

      <div
        className="max-w-xl p-8 rounded-xl"
        style={{ background: "var(--color-bg-card)", border: "1px solid var(--color-border)" }}
      >
        <div className="flex flex-col gap-5">
          {[
            { label: "Full Name", placeholder: "John Doe", type: "text" },
            { label: "Email", placeholder: "john@example.com", type: "email" },
            { label: "Age", placeholder: "25", type: "number" },
            { label: "Bio", placeholder: "Tell us about yourself...", type: "text" },
          ].map(({ label, placeholder, type }) => (
            <div key={label}>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text)" }}>
                {label}
              </label>
              <input
                type={type}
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
            style={{ background: "var(--color-primary)" }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
