import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useAdminAuth } from "@/hooks/use-admin-auth";

type RequestItem = {
  id: string;
  type: "lead" | "application" | "newsletter";
  title: string;
  subtitle: string;
  email: string;
  status: "new" | "in_progress" | "closed" | "spam";
  createdAt: string;
  sourcePath: string | null;
};

export const Route = createFileRoute("/admin/requests")({
  head: () => ({ meta: [{ title: "Admin Requests | Conquer Hire" }] }),
  component: AdminRequestsPage,
});

function AdminRequestsPage() {
  const navigate = useNavigate();
  const { loading: authLoading, admin } = useAdminAuth();
  const [records, setRecords] = useState<RequestItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!authLoading && !admin) {
      navigate({ to: "/admin/login" });
    }
  }, [admin, authLoading, navigate]);

  const query = useMemo(
    () =>
      new URLSearchParams({
        page: String(page),
        pageSize: "10",
        type,
        status,
        search,
      }),
    [page, search, status, type],
  );

  useEffect(() => {
    if (!admin) return;
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      try {
        const response = await fetch(`/api/admin/requests?${query.toString()}`, {
          credentials: "include",
        });
        const payload = (await response.json()) as {
          ok: boolean;
          data?: {
            data: RequestItem[];
            pagination: { totalPages: number };
          };
        };
        if (!cancelled && response.ok && payload.ok && payload.data) {
          setRecords(payload.data.data);
          setTotalPages(payload.data.pagination.totalPages);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [admin, query]);

  if (authLoading || !admin) {
    return <div className="min-h-screen gradient-hero p-8 text-grey-mid">Loading admin...</div>;
  }

  return (
    <section className="min-h-screen gradient-hero p-6 md:p-10">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold">Requests Dashboard</h1>
            <p className="text-grey-mid text-sm mt-1">Review and manage incoming submissions.</p>
          </div>
          <button
            className="btn-outline"
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST", credentials: "include" });
              navigate({ to: "/admin/login" });
            }}
          >
            Logout
          </button>
        </div>

        <div className="mt-6 glass-strong rounded-2xl p-4 grid md:grid-cols-4 gap-3">
          <input
            placeholder="Search by title/email"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            className="bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white placeholder:text-grey-mid focus:border-orange focus:outline-none"
          />
          <select
            value={type}
            onChange={(e) => {
              setPage(1);
              setType(e.target.value);
            }}
            className="bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white focus:border-orange focus:outline-none"
          >
            <option value="all">All types</option>
            <option value="lead">Leads</option>
            <option value="application">Applications</option>
            <option value="newsletter">Newsletter</option>
          </select>
          <select
            value={status}
            onChange={(e) => {
              setPage(1);
              setStatus(e.target.value);
            }}
            className="bg-white/5 border border-white/15 rounded-md px-3 py-2 text-sm text-white focus:border-orange focus:outline-none"
          >
            <option value="all">All statuses</option>
            <option value="new">New</option>
            <option value="in_progress">In progress</option>
            <option value="closed">Closed</option>
            <option value="spam">Spam</option>
          </select>
          <button className="btn-primary" onClick={() => setPage(1)}>
            Apply Filters
          </button>
        </div>

        <div className="mt-5 glass rounded-2xl overflow-hidden">
          <div className="grid grid-cols-12 gap-2 px-4 py-3 text-xs uppercase tracking-wider text-grey-mid border-b border-white/10">
            <div className="col-span-4">Request</div>
            <div className="col-span-2">Type</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Created</div>
            <div className="col-span-2">Action</div>
          </div>
          {isLoading ? (
            <div className="px-4 py-6 text-grey-mid">Loading requests...</div>
          ) : records.length === 0 ? (
            <div className="px-4 py-6 text-grey-mid">No records found.</div>
          ) : (
            records.map((item) => (
              <div key={`${item.type}:${item.id}`} className="grid grid-cols-12 gap-2 px-4 py-4 border-b border-white/5 text-sm">
                <div className="col-span-4">
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-grey-mid text-xs">{item.email}</div>
                </div>
                <div className="col-span-2 capitalize">{item.type}</div>
                <div className="col-span-2 capitalize">{item.status.replace("_", " ")}</div>
                <div className="col-span-2">{new Date(item.createdAt).toLocaleDateString()}</div>
                <div className="col-span-2">
                  <Link to="/admin/requests/$id" params={{ id: item.id }} search={{ type: item.type }} className="btn-ghost">
                    Open
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button className="btn-outline" disabled={page <= 1} onClick={() => setPage((current) => Math.max(current - 1, 1))}>
            Previous
          </button>
          <div className="text-sm text-grey-mid">
            Page {page} of {Math.max(totalPages, 1)}
          </div>
          <button className="btn-outline" disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)}>
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
