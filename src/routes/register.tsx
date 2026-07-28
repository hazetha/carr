import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Mail, Lock, User, Phone, MapPin, Upload, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create your account — DrivoRent" },
      { name: "description", content: "Sign up for DrivoRent to book premium cars and bikes across India." },
      { property: "og:title", content: "Create your account — DrivoRent" },
      { property: "og:description", content: "Join thousands of happy renters." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-hero py-10">
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: "radial-gradient(circle at 30% 30%, oklch(0.7 0.22 235 / 0.5), transparent 50%), radial-gradient(circle at 70% 70%, oklch(0.55 0.19 255 / 0.5), transparent 50%)",
      }} />
      <div className="relative mx-auto max-w-2xl px-4">
        <div className="mb-6 flex justify-center"><Logo dark /></div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-dark rounded-3xl p-8 shadow-elevated">
          <h1 className="text-2xl font-bold text-white">Create your account</h1>
          <p className="mt-1 text-sm text-white/70">Get started in less than a minute</p>

          <form
            onSubmit={(e) => { e.preventDefault(); toast.success("Account created!"); navigate({ to: "/dashboard" }); }}
            className="mt-6 grid gap-4 md:grid-cols-2"
          >
            <Field icon={User} label="Full name" placeholder="John Doe" />
            <Field icon={Phone} label="Mobile" placeholder="+91 98765 43210" />
            <Field icon={Mail} label="Email" type="email" placeholder="you@example.com" className="md:col-span-2" />
            <Field icon={MapPin} label="Address" placeholder="Your address" className="md:col-span-2" />
            <FileField label="Driving License" />
            <FileField label="Aadhaar Card" />
            <Field icon={Lock} label="Password" type="password" placeholder="••••••••" />
            <Field icon={Lock} label="Confirm password" type="password" placeholder="••••••••" />

            <Button type="submit" size="lg" className="mt-2 w-full bg-gradient-brand shadow-glow md:col-span-2">
              Create account <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-white/70">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-white hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, className = "", ...props }: any) {
  return (
    <div className={className}>
      <Label className="mb-1.5 block text-white/80">{label}</Label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
        <Input {...props} className="h-11 border-white/15 bg-white/5 pl-10 text-white placeholder:text-white/40" />
      </div>
    </div>
  );
}

function FileField({ label }: { label: string }) {
  return (
    <div>
      <Label className="mb-1.5 block text-white/80">{label}</Label>
      <label className="flex h-11 cursor-pointer items-center gap-3 rounded-md border border-dashed border-white/20 bg-white/5 px-3 text-sm text-white/60 hover:border-white/40">
        <Upload className="h-4 w-4" />
        Click to upload
        <input type="file" className="hidden" />
      </label>
    </div>
  );
}
