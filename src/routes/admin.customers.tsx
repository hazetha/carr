import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/customers")({
  component: AdminCustomers,
});

const customers = [
  { id: "C001", name: "Jane Smith", email: "jane@email.com", phone: "+91 98765 43210", verified: true, bookings: 12, joined: "Jan 2026" },
  { id: "C002", name: "Rahul Sharma", email: "rahul@email.com", phone: "+91 98765 43211", verified: true, bookings: 8, joined: "Feb 2026" },
  { id: "C003", name: "Priya Patel", email: "priya@email.com", phone: "+91 98765 43212", verified: false, bookings: 3, joined: "Jun 2026" },
  { id: "C004", name: "Amit Kumar", email: "amit@email.com", phone: "+91 98765 43213", verified: true, bookings: 15, joined: "Dec 2025" },
];

function AdminCustomers() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Customer Management</h1>
        <p className="text-muted-foreground">View, verify, and manage customers</p>
      </div>
      <div className="glass overflow-hidden rounded-2xl shadow-glass">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Bookings</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} className="border-t border-border">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-brand text-xs font-semibold text-white">{c.name.split(" ").map(s => s[0]).join("")}</div>
                      <div>
                        <div className="font-semibold">{c.name}</div>
                        <div className="text-xs text-muted-foreground">{c.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <div>{c.email}</div>
                    <div className="text-xs">{c.phone}</div>
                  </td>
                  <td className="px-4 py-3 font-semibold">{c.bookings}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.joined}</td>
                  <td className="px-4 py-3">
                    <Badge className={c.verified ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-0" : "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-0"}>
                      {c.verified ? "Verified" : "Pending"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right"><Button size="sm" variant="outline">View</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
