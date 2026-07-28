import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

export const Route = createFileRoute("/dashboard/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and preferences</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <div className="glass rounded-2xl p-6 shadow-glass">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-brand text-xl font-bold text-white shadow-glow">JS</div>
            <div>
              <div className="text-lg font-bold">Jane Smith</div>
              <div className="text-sm text-muted-foreground">jane.smith@email.com</div>
            </div>
          </div>
          <div className="mt-6 space-y-3 text-sm">
            <Row label="Member since" value="Jan 2026" />
            <Row label="Total rentals" value="12" />
            <Row label="Total spent" value="₹42,300" />
            <Row label="Loyalty tier" value="Gold" />
          </div>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); toast.success("Profile updated"); }} className="glass rounded-2xl p-6 shadow-glass space-y-4">
          <h2 className="text-lg font-semibold">Personal information</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Full name" defaultValue="Jane Smith" />
            <Field label="Mobile" defaultValue="+91 98765 43210" />
            <Field label="Email" defaultValue="jane.smith@email.com" />
            <Field label="Emergency contact" defaultValue="+91 91234 56789" />
            <Field label="Address" defaultValue="Mumbai, India" className="md:col-span-2" />
          </div>
          <div className="border-t border-border pt-4">
            <h3 className="mb-3 font-semibold">Preferences</h3>
            <div className="space-y-3">
              <Toggle label="Email notifications" defaultChecked />
              <Toggle label="SMS notifications" defaultChecked />
              <Toggle label="Push notifications" />
              <Toggle label="Dark mode" />
            </div>
          </div>
          <Button type="submit" className="bg-gradient-brand shadow-glow">Save changes</Button>
        </form>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return <div className="flex justify-between border-b border-border/50 pb-2"><span className="text-muted-foreground">{label}</span><span className="font-medium">{value}</span></div>;
}

function Field({ label, className = "", ...props }: any) {
  return (
    <div className={className}>
      <Label className="mb-1.5 block">{label}</Label>
      <Input {...props} />
    </div>
  );
}

function Toggle({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm">{label}</span>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
