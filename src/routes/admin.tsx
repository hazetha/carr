import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard-shell";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — DrivoRent" },
      { name: "description", content: "Admin console for managing fleet, bookings, and customers." },
      { property: "og:title", content: "Admin — DrivoRent" },
      { property: "og:description", content: "Fleet management console." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <DashboardShell variant="admin" />,
});
