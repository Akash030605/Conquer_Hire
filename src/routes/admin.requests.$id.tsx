import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useAdminAuth } from "@/hooks/use-admin-auth";

type DetailResponse = {
  type: "lead" | "application" | "newsletter";
  data: Record<string, unknown> & {
    status?: "new" | "in_progress" | "closed" | "spam";
    adminNotes?: string | null;
  };
};

export const Route = createFileRoute("/admin/requests/$id")({
  validateSearch: (search: Record<string, unknown>) => ({
    type: (search.type as "lead" | "application" | "newsletter") ?? "lead",
  }),
  head: () => ({ meta: [{ title: "Request Details | Conquer Hire" }] }),
  component: AdminRequestDetailPage,
});

function AdminRequestDetailPage() {
  const navigate = useNavigate();
  const { loading: authLoading, admin } = useAdminAuth();
  const { id } = Route.useParams();
  const { type } = Route.useSearch();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [detail, setDetail] = useState<DetailResponse | null>(null);
  const [status, setStatus] = useState<"new" | "in_progress" | "closed" | "spam">("new");
  const [adminNotes, setAdminNotes] = useState("");
  const query = useMemo(() => new URLSearchParams({ type }), [type]);

  useEffect(() => {
    if (!authLoading && !admin) {
      navigate({ to: "/admin/login" });
    }
  }, [admin, authLoading, navigate]);

  useEffect(() => {
    if (!admin) return;
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const response = await fetch(`/api/admin/requests/${id}?${query.toString()}`, {
          credentials: "include",
        });
        const payload = (await response.json()) as { ok: boolean; data?: DetailResponse };
        if (!cancelled && response.ok && payload.ok && payload.data) {
          setDetail(payload.data);
          setStatus(payload.data.data.status ?? "new");
          setAdminNotes(String(payload.data.data.adminNotes ?? ""));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [admin, id, query]);

  if (authLoading || !admin) {
    return <div className="min-h-screen gradient-hero p-8 text-grey-mid">Loading admin...</div>;
  }

  return (
    <section className="min-h-screen gradient-hero p-6 md:p-10">
      <div className="container-x">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl font-bold">Request Details</h1>
          <Link className="btn-outline" to="/admin/requests">
            Back to list
          </Link>
        </div>

        {loading || !detail ? (
          <div className="mt-6 text-grey-mid">Loading details...</div>
        ) : (
          <div className="mt-6 grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 glass rounded-2xl p-6">
              <div className="label-tag mb-3">{detail.type}</div>
              <pre className="text-sm whitespace-pre-wrap break-words text-grey-mid">
                {JSON.stringify(detail.data, null, 2)}
              </pre>
            </div>

            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-xl font-semibold">Admin Actions</h2>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value as "new" | "in_progress" | "closed" | "spam")}
                className="w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-white focus:border-orange focus:outline-none"
              >
                <option value="new">New</option>
                <option value="in_progress">In progress</option>
                <option value="closed">Closed</option>
                <option value="spam">Spam</option>
              </select>
              <textarea
                value={adminNotes}
                onChange={(event) => setAdminNotes(event.target.value)}
                rows={6}
                className="w-full bg-white/5 border border-white/15 rounded-md px-3 py-2 text-white focus:border-orange focus:outline-none"
                placeholder="Internal notes..."
              />
              <button
                className="btn-primary w-full"
                disabled={saving}
                onClick={async () => {
                  setSaving(true);
                  try {
                    const response = await fetch(`/api/admin/requests/${id}?${query.toString()}`, {
                      method: "PATCH",
                      credentials: "include",
                      headers: { "content-type": "application/json" },
                      body: JSON.stringify({ status, adminNotes }),
                    });
                    const payload = (await response.json()) as { ok: boolean; data?: DetailResponse };
                    if (response.ok && payload.ok && payload.data) {
                      setDetail(payload.data);
                    }
                  } finally {
                    setSaving(false);
                  }
                }}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
