import { createFileRoute } from "@tanstack/react-router";
import { clearSessionCookie } from "@/lib/auth";
import { ok } from "@/lib/http";

export const Route = createFileRoute("/api/admin/logout")({
  server: {
    handlers: {
      POST: async () => {
        const response = ok({ loggedOut: true });
        response.headers.set("set-cookie", clearSessionCookie());
        return response;
      },
    },
  },
});
