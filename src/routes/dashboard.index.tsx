import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Car, Calendar, Wallet, Bell, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { bookings } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/")({
  component: CustomerDashboard,
});

const stats = [
  { label: "Active Rentals", value: "2", icon: Car, tone: "from-blue-500 to-cyan-500" },
  { label: "Upcoming", value: "1", icon: Calendar, tone: "from-violet-500 to-purple-500" },
  { label: "Total Spending", value: "₹22,100", icon: TrendingUp, tone: "from-emerald-500 to-teal-500" },
  { label: "Wallet Balance", value: "₹1,250", icon: Wallet, tone: "from-orange-500 to-amber-500" },
];

function CustomerDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-hero p-8 text-white shadow-elevated"
      >
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: "radial-gradient(circle at 80% 20%, oklch(0.7 0.22 235 / 0.5), transparent 50%)",
        }} />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm text-white/70">Welcome back</div>
            <h1 className="text-2xl font-bold md:text-3xl">Hey Jane, ready to hit the road?</h1>
            <p className="mt-1 text-white/80">You have 1 upcoming booking this week.</p>
          </div>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
            <Link to="/vehicles">Book a vehicle <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
            className="glass rounded-2xl p-5 shadow-glass"
          >
            <div className={`mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${s.tone} text-white shadow-glow`}>
              <s.icon className="h-5 w-5" />
            </div>
            <div className="text-2xl font-bold">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Bookings */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6 shadow-glass">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent bookings</h2>
            <Link to="/dashboard/bookings" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {bookings.slice(0, 4).map((b) => (
              <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 p-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-brand text-white"><Car className="h-4 w-4" /></div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{b.vehicle}</div>
                    <div className="text-xs text-muted-foreground">{b.pickup} → {b.return}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={b.status} />
                  <div className="text-sm font-semibold">₹{b.amount.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-6 shadow-glass">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Notifications</h2>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="space-y-3">
            {[
              { t: "Booking confirmed", d: "Toyota Fortuner on Jul 25", tone: "bg-emerald-500" },
              { t: "Payment successful", d: "₹4,800 for Honda City", tone: "bg-blue-500" },
              { t: "Reminder", d: "Return Kawasaki Ninja tomorrow", tone: "bg-amber-500" },
            ].map((n, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl bg-muted/40 p-3">
                <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${n.tone}`} />
                <div>
                  <div className="text-sm font-medium">{n.t}</div>
                  <div className="text-xs text-muted-foreground">{n.d}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Upcoming: "bg-blue-500/15 text-blue-600 dark:text-blue-300",
    Running: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
    Completed: "bg-muted text-muted-foreground",
    Cancelled: "bg-red-500/15 text-red-600 dark:text-red-300",
  };
  return <Badge className={`${map[status]} border-0`}>{status}</Badge>;
}
