import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Settings</h1>
        <p className="text-muted-foreground">Configure rental charges, taxes, and company profile</p>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); toast.success("Settings saved"); }} className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-2xl p-6 shadow-glass space-y-4">
          <h2 className="text-lg font-semibold">Pricing & taxes</h2>
          <Field label="Late fee (per hour)" defaultValue="200" prefix="₹" />
          <Field label="GST (%)" defaultValue="18" prefix="%" />
          <Field label="Security deposit" defaultValue="5000" prefix="₹" />
          <Field label="Cancellation fee" defaultValue="500" prefix="₹" />
        </div>
        <div className="glass rounded-2xl p-6 shadow-glass space-y-4">
          <h2 className="text-lg font-semibold">Company profile</h2>
          <Field label="Company name" defaultValue="DrivoRent Pvt. Ltd." />
          <Field label="Support email" defaultValue="support@drivorent.com" />
          <Field label="Support phone" defaultValue="+91 98765 43210" />
          <Field label="Business hours" defaultValue="24/7" />
        </div>
        <Button type="submit" className="bg-gradient-brand shadow-glow lg:col-span-2">Save all settings</Button>
      </form>
    </div>
  );
}

function Field({ label, prefix, ...props }: any) {
  return (
    <div>
      <Label className="mb-1.5 block">{label}</Label>
      <div className="relative">
        {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{prefix}</span>}
        <Input {...props} className={prefix ? "pl-8" : ""} />
      </div>
    </div>
  );
}
