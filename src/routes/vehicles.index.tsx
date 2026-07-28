import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Filter, Search, X } from "lucide-react";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { vehicles } from "@/lib/mock-data";

export const Route = createFileRoute("/vehicles/")({
  component: VehiclesList,
});

const categories = ["All", "Car", "Bike", "SUV", "Sedan", "Hatchback", "Sports Bike", "Scooter"];

function VehiclesList() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => vehicles.filter((v) => {
    const okCat =
      cat === "All" ||
      (cat === "Car" && v.type === "car") ||
      (cat === "Bike" && v.type === "bike") ||
      v.category === cat;
    const okQ = !q || `${v.brand} ${v.model}`.toLowerCase().includes(q.toLowerCase());
    const okPrice = v.pricePerDay <= maxPrice;
    return okCat && okQ && okPrice;
  }), [cat, q, maxPrice]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold md:text-4xl">Find your perfect ride</h1>
        <p className="mt-2 text-muted-foreground">{filtered.length} vehicles available across India</p>
      </motion.div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search brand or model..." className="pl-10 h-11" />
        </div>
        <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="h-11">
          <Filter className="mr-2 h-4 w-4" /> Filters
        </Button>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
              cat === c ? "bg-gradient-brand text-white shadow-glow" : "bg-muted text-muted-foreground hover:bg-accent"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {showFilters && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-6 glass rounded-2xl p-6">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-sm font-medium">Max daily price: ₹{maxPrice}</div>
            <button onClick={() => setShowFilters(false)}><X className="h-4 w-4 text-muted-foreground" /></button>
          </div>
          <Slider value={[maxPrice]} onValueChange={(v) => setMaxPrice(v[0])} max={5000} step={100} />
        </motion.div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((v, i) => <VehicleCard key={v.id} v={v} index={i} />)}
      </div>
      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border p-16 text-center text-muted-foreground">
          No vehicles match your filters.
        </div>
      )}
    </div>
  );
}
