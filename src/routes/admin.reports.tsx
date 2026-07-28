import { createFileRoute } from "@tanstack/react-router";
import { FileText, FileSpreadsheet, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/reports")({
  component: ReportsPage,
});

const reports = [
  { name: "Revenue Report", desc: "Monthly breakdown of all rental revenue" },
  { name: "Vehicle Report", desc: "Fleet utilization and performance" },
  { name: "Customer Report", desc: "Customer demographics and behavior" },
  { name: "Maintenance Report", desc: "Service history and upcoming maintenance" },
  { name: "Rental Report", desc: "Detailed rental analytics by category" },
];

function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Reports</h1>
        <p className="text-muted-foreground">Export detailed reports in multiple formats</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {reports.map((r) => (
          <div key={r.name} className="glass rounded-2xl p-6 shadow-glass">
            <h3 className="font-semibold">{r.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline"><FileText className="mr-2 h-4 w-4" /> PDF</Button>
              <Button size="sm" variant="outline"><FileSpreadsheet className="mr-2 h-4 w-4" /> Excel</Button>
              <Button size="sm" variant="outline"><FileDown className="mr-2 h-4 w-4" /> CSV</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
