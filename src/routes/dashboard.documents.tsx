import { createFileRoute } from "@tanstack/react-router";
import { FileCheck, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/documents")({
  component: DocsPage,
});

function DocsPage() {
  const docs = [
    { name: "Driving License", status: "Verified", uploaded: "2026-01-15" },
    { name: "Aadhaar Card", status: "Verified", uploaded: "2026-01-15" },
    { name: "PAN Card", status: "Pending", uploaded: null },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Documents</h1>
        <p className="text-muted-foreground">Upload and manage your verification documents</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {docs.map((d) => (
          <div key={d.name} className="glass rounded-2xl p-5 shadow-glass">
            <div className="mb-3 flex items-center justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-white"><FileCheck className="h-5 w-5" /></div>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${d.status === "Verified" ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" : "bg-amber-500/15 text-amber-600 dark:text-amber-300"}`}>
                {d.status}
              </span>
            </div>
            <div className="font-semibold">{d.name}</div>
            <div className="text-xs text-muted-foreground">{d.uploaded ? `Uploaded ${d.uploaded}` : "Not uploaded"}</div>
            <Button variant="outline" size="sm" className="mt-4 w-full"><Upload className="mr-2 h-4 w-4" /> {d.uploaded ? "Replace" : "Upload"}</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
