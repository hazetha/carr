import { createFileRoute } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard-shell";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — DrivoRent" },
      { name: "description", content: "Manage your rentals, bookings, and account." },
      { property: "og:title", content: "Dashboard — DrivoRent" },
      { property: "og:description", content: "Your rental command center." },
    ],
  }),
  component: () => <DashboardShell variant="customer" />,
});
