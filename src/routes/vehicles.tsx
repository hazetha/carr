import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const Route = createFileRoute("/vehicles")({
  head: () => ({
    meta: [
      { title: "Browse Vehicles — DrivoRent" },
      { name: "description", content: "Explore our full fleet of cars and bikes available for rent." },
      { property: "og:title", content: "Browse Vehicles — DrivoRent" },
      { property: "og:description", content: "Explore our full fleet of premium rentals." },
    ],
  }),
  component: () => (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-28">
        <Outlet />
      </div>
      <Footer />
    </div>
  ),
});
