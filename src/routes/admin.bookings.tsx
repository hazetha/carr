import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { bookings } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/bookings")({
  component: AdminBookings,
});

const colors: Record<string, string> = {
  Upcoming: "bg-blue-500/15 text-blue-600 dark:text-blue-300",
  Running: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
  Completed: "bg-muted text-muted-foreground",
  Cancelled: "bg-red-500/15 text-red-600 dark:text-red-300",
};

function AdminBookings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Booking Management</h1>
        <p className="text-muted-foreground">Approve, assign, and track all bookings</p>
      </div>
      <div className="glass overflow-hidden rounded-2xl shadow-glass">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Booking ID</th>
                <th className="px-4 py-3">Vehicle</th>
                <th className="px-4 py-3">Pickup</th>
                <th className="px-4 py-3">Return</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t border-border">
                  <td className="px-4 py-3 font-mono text-xs">{b.id}</td>
                  <td className="px-4 py-3 font-medium">{b.vehicle}</td>
                  <td className="px-4 py-3">{b.pickup}</td>
                  <td className="px-4 py-3">{b.return}</td>
                  <td className="px-4 py-3 font-semibold">₹{b.amount.toLocaleString()}</td>
                  <td className="px-4 py-3"><Badge className={`${colors[b.status]} border-0`}>{b.status}</Badge></td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button size="icon" variant="ghost" className="text-emerald-500"><Check className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="text-red-500"><X className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
