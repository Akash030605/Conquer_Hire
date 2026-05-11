import { useEffect, useState } from "react";

type AdminUser = {
  id: string;
  email: string;
  fullName?: string | null;
};

export function useAdminAuth() {
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const response = await fetch("/api/admin/me", { credentials: "include" });
        const payload = (await response.json()) as { ok: boolean; data?: AdminUser };
        if (!cancelled && response.ok && payload.ok) {
          setAdmin(payload.data ?? null);
        } else if (!cancelled) {
          setAdmin(null);
        }
      } catch {
        if (!cancelled) {
          setAdmin(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { loading, admin };
}
