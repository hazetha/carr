import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Lock, ArrowRight, User, Shield } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — DrivoRent" },
      { name: "description", content: "Sign in to your DrivoRent account to manage bookings and rentals." },
      { property: "og:title", content: "Sign in — DrivoRent" },
      { property: "og:description", content: "Access your rental dashboard." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [role, setRole] = useState<"customer" | "admin">("customer");
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: "radial-gradient(circle at 20% 30%, oklch(0.7 0.22 235 / 0.5), transparent 50%), radial-gradient(circle at 80% 70%, oklch(0.55 0.19 255 / 0.5), transparent 50%)",
      }} />
      <div className="relative mx-auto flex min-h-screen max-w-md items-center justify-center px-4 py-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
          <div className="mb-8 flex justify-center"><Logo dark /></div>
          <div className="glass-dark rounded-3xl p-8 shadow-elevated">
            <h1 className="text-2xl font-bold text-white">Welcome back</h1>
            <p className="mt-1 text-sm text-white/70">Sign in to continue your journey</p>

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-white/5 p-1">
              {(["customer", "admin"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium capitalize transition-all ${
                    role === r ? "bg-gradient-brand text-white shadow-glow" : "text-white/70"
                  }`}
                >
                  {r === "customer" ? <User className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
                  {r}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Signed in successfully");
                navigate({ to: role === "admin" ? "/admin" : "/dashboard" });
              }}
              className="mt-6 space-y-4"
            >
              <FormField icon={Mail} label="Email" type="email" placeholder="you@example.com" />
              <FormField icon={Lock} label="Password" type="password" placeholder="••••••••" />

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-white/80">
                  <Checkbox className="border-white/40 data-[state=checked]:bg-primary" />
                  Remember me
                </label>
                <a href="#" className="text-white/80 hover:text-white">Forgot password?</a>
              </div>

              <Button type="submit" size="lg" className="w-full bg-gradient-brand shadow-glow">
                Sign in <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-white/70">
              Don't have an account?{" "}
              <Link to="/register" className="font-semibold text-white hover:underline">Create one</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FormField({ icon: Icon, label, ...props }: any) {
  return (
    <div>
      <Label className="mb-1.5 block text-white/80">{label}</Label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
        <Input {...props} className="h-11 border-white/15 bg-white/5 pl-10 text-white placeholder:text-white/40 focus-visible:border-primary focus-visible:ring-primary" />
      </div>
    </div>
  );
}
