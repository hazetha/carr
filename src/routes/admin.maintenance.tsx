import { createFileRoute } from "@tanstack/react-router";
import { Wrench, Droplet, Shield, FileText } from "lucide-react";

export const Route = createFileRoute("/admin/maintenance")({
  component: MaintenancePage,
});

const items = [
  { icon: Droplet, task: "Oil Change", vehicle: "Toyota Fortuner (MH01AB1234)", due: "2026-07-30", status: "Due soon" },
  { icon: Shield, task: "Insurance Renewal", vehicle: "Honda City (MH02CD5678)", due: "2026-08-15", status: "Scheduled" },
  { icon: FileText, task: "RC Renewal", vehicle: "Maruti Swift (MH03EF9012)", due: "2026-09-01", status: "Scheduled" },
  { icon: Wrench, task: "Damage Report", vehicle: "Kawasaki Ninja (MH04GH3456)", due: "2026-07-25", status: "Urgent" },
];

const tone: Record<string, string> = {
  "Urgent": "bg-red-500/15 text-red-600 dark:text-red-300",
  "Due soon": "bg-amber-500/15 text-amber-600 dark:text-amber-300",
  "Scheduled": "bg-blue-500/15 text-blue-600 dark:text-blue-300",
};

function MaintenancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Maintenance</h1>
        <p className="text-muted-foreground">Service schedules and vehicle health</p>
      </div>
      <div className="grid gap-4">
        {items.map((i, idx) => (
          <div key={idx} className="glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 shadow-glass">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-white"><i.icon className="h-5 w-5" /></div>
              <div>
                <div className="font-semibold">{i.task}</div>
                <div className="text-sm text-muted-foreground">{i.vehicle}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xs text-muted-foreground">Due</div>
                <div className="text-sm font-semibold">{i.due}</div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${tone[i.status]}`}>{i.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
