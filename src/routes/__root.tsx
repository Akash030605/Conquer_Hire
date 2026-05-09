import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";

import appCss from "../styles.css?url";
import { Navbar } from "../components/site/Navbar";
import { Footer } from "../components/site/Footer";
import { WhatsAppFloat } from "../components/site/WhatsAppFloat";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center gradient-hero px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display font-black gradient-text-orange">404</h1>
        <h2 className="mt-4 text-xl font-display font-semibold text-white">Page not found</h2>
        <p className="mt-2 text-sm text-grey-mid">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">Go home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center gradient-hero px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-display font-semibold text-white">This page didn't load</h1>
        <p className="mt-2 text-sm text-grey-mid">{error.message || "Something went wrong."}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-primary">Try again</button>
          <a href="/" className="btn-outline">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Conquer Hire | Strategic IT & Enterprise Recruitment Partner India" },
      { name: "description", content: "Conquer Hire LLP — strategic staffing and talent solutions across AI, Cloud, GCC, Enterprise, Leadership, and Workforce Scaling." },
      { property: "og:title", content: "Conquer Hire | Strategic IT & Enterprise Recruitment Partner India" },
      { property: "og:description", content: "Conquer Hire LLP — strategic staffing and talent solutions across AI, Cloud, GCC, Enterprise, Leadership, and Workforce Scaling." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Conquer Hire | Strategic IT & Enterprise Recruitment Partner India" },
      { name: "twitter:description", content: "Conquer Hire LLP — strategic staffing and talent solutions across AI, Cloud, GCC, Enterprise, Leadership, and Workforce Scaling." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/540c84e3-42fd-4567-80e5-52917bedc485/id-preview-50c1a433--7edd33a3-2e27-4cb8-9926-9701ffaf960e.lovable.app-1778345473317.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/540c84e3-42fd-4567-80e5-52917bedc485/id-preview-50c1a433--7edd33a3-2e27-4cb8-9926-9701ffaf960e.lovable.app-1778345473317.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/assets/conquer-hire-logo.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  return (
    <QueryClientProvider client={queryClient}>
      <Navbar />
      <main className="pt-[72px] min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={router.state.location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppFloat />
    </QueryClientProvider>
  );
}
