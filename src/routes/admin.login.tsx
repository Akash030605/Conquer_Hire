import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login | Conquer Hire" }] }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <section className="min-h-screen gradient-hero flex items-center justify-center px-4">
      <div className="w-full max-w-md glass-strong rounded-2xl p-8">
        <h1 className="font-display text-3xl font-bold">Admin Login</h1>
        <p className="text-grey-mid text-sm mt-2">Sign in to manage leads and applications.</p>
        <form
          className="mt-6 space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            setSubmitting(true);
            setError(null);
            const formData = new FormData(event.currentTarget);
            try {
              const response = await fetch("/api/admin/login", {
                method: "POST",
                headers: { "content-type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                  email: String(formData.get("email") ?? "").trim(),
                  password: String(formData.get("password") ?? ""),
                }),
              });
              const payload = (await response.json()) as { ok: boolean; error?: { message?: string } };
              if (!response.ok || !payload.ok) {
                setError(payload.error?.message ?? "Unable to login.");
                return;
              }
              navigate({ to: "/admin/requests" });
            } catch {
              setError("Network error. Please try again.");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <input
            name="email"
            type="email"
            required
            placeholder="admin@conquerhire.com"
            className="w-full bg-white/5 border border-white/15 rounded-md px-4 py-3 text-white placeholder:text-grey-mid focus:border-orange focus:outline-none"
          />
          <input
            name="password"
            type="password"
            required
            placeholder="Password"
            className="w-full bg-white/5 border border-white/15 rounded-md px-4 py-3 text-white placeholder:text-grey-mid focus:border-orange focus:outline-none"
          />
          {error ? <p className="text-sm text-red-400">{error}</p> : null}
          <button className="btn-primary w-full" type="submit" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </section>
  );
}
