import { createFileRoute } from "@tanstack/react-router";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { vehicles } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/vehicles")({
  component: AdminVehicles,
});

function AdminVehicles() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Vehicle Management</h1>
          <p className="text-muted-foreground">Add, edit, and manage your fleet</p>
        </div>
        <Button className="bg-gradient-brand shadow-glow"><Plus className="mr-2 h-4 w-4" /> Add vehicle</Button>
      </div>

      <div className="glass overflow-hidden rounded-2xl shadow-glass">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Vehicle</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Fuel</th>
                <th className="px-4 py-3">Daily ₹</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id} className="border-t border-border">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={v.image} className="h-10 w-14 rounded-lg object-cover" />
                      <div>
                        <div className="font-semibold">{v.brand} {v.model}</div>
                        <div className="text-xs text-muted-foreground">{v.year} · {v.color}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{v.category}</td>
                  <td className="px-4 py-3">{v.fuel}</td>
                  <td className="px-4 py-3 font-semibold">₹{v.pricePerDay}</td>
                  <td className="px-4 py-3 text-muted-foreground">{v.location}</td>
                  <td className="px-4 py-3">
                    <Badge className={v.available ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-0" : "bg-red-500/15 text-red-600 dark:text-red-300 border-0"}>
                      {v.available ? "Available" : "Rented"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button size="icon" variant="ghost"><Edit className="h-4 w-4" /></Button>
                      <Button size="icon" variant="ghost" className="text-red-500"><Trash2 className="h-4 w-4" /></Button>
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
