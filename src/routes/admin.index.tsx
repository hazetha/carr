import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Users, Car, Bike, Calendar, DollarSign, TrendingUp, AlertCircle, Package,
} from "lucide-react";
import {
  LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from "recharts";
import { revenueData, vehicleUsage } from "@/lib/mock-data";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboard,
});

const stats = [
  { label: "Total Customers", value: "2,340", change: "+12%", icon: Users, tone: "from-blue-500 to-cyan-500" },
  { label: "Total Vehicles", value: "487", change: "+8", icon: Package, tone: "from-violet-500 to-purple-500" },
  { label: "Cars Available", value: "312", change: "68%", icon: Car, tone: "from-emerald-500 to-teal-500" },
  { label: "Bikes Available", value: "156", change: "82%", icon: Bike, tone: "from-orange-500 to-amber-500" },
  { label: "Today's Bookings", value: "84", change: "+23%", icon: Calendar, tone: "from-pink-500 to-rose-500" },
  { label: "Revenue (MTD)", value: "₹8.4L", change: "+18%", icon: DollarSign, tone: "from-indigo-500 to-blue-500" },
  { label: "Profit (MTD)", value: "₹2.1L", change: "+15%", icon: TrendingUp, tone: "from-emerald-500 to-lime-500" },
  { label: "Pending Payments", value: "₹42K", change: "12 items", icon: AlertCircle, tone: "from-red-500 to-orange-500" },
];

const COLORS = ["oklch(0.55 0.19 255)", "oklch(0.65 0.17 210)", "oklch(0.7 0.15 180)", "oklch(0.6 0.22 290)"];

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Admin Overview</h1>
        <p className="text-muted-foreground">Live metrics across your entire fleet</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
            className="glass rounded-2xl p-5 shadow-glass"
          >
            <div className="flex items-start justify-between">
              <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${s.tone} text-white shadow-glow`}>
                <s.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{s.change}</span>
            </div>
            <div className="mt-3 text-2xl font-bold">{s.value}</div>
            <div className="text-sm text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-6 shadow-glass">
          <h2 className="mb-4 text-lg font-semibold">Monthly Revenue</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.015 250 / 0.3)" />
                <XAxis dataKey="month" stroke="oklch(0.5 0.02 255)" fontSize={12} />
                <YAxis stroke="oklch(0.5 0.02 255)" fontSize={12} />
                <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.9 0.015 250)", borderRadius: 12 }} />
                <Line type="monotone" dataKey="revenue" stroke="oklch(0.55 0.19 255)" strokeWidth={3} dot={{ fill: "oklch(0.55 0.19 255)", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-6 shadow-glass">
          <h2 className="mb-4 text-lg font-semibold">Vehicle Usage</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={vehicleUsage} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={45} paddingAngle={4}>
                  {vehicleUsage.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-2xl p-6 shadow-glass">
        <h2 className="mb-4 text-lg font-semibold">Booking Trend</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.015 250 / 0.3)" />
              <XAxis dataKey="month" stroke="oklch(0.5 0.02 255)" fontSize={12} />
              <YAxis stroke="oklch(0.5 0.02 255)" fontSize={12} />
              <Tooltip contentStyle={{ background: "oklch(1 0 0)", border: "1px solid oklch(0.9 0.015 250)", borderRadius: 12 }} />
              <Bar dataKey="bookings" fill="oklch(0.65 0.17 210)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}
