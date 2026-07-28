import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Star, Fuel, Users, Gauge } from "lucide-react";
import type { Vehicle } from "@/lib/mock-data";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export function VehicleCard({ v, index = 0 }: { v: Vehicle; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group glass relative overflow-hidden rounded-2xl shadow-glass"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={v.image}
          alt={`${v.brand} ${v.model}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <Badge className="bg-gradient-brand text-white border-0">{v.category}</Badge>
          {!v.available && <Badge variant="destructive">Unavailable</Badge>}
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-xs text-white backdrop-blur">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          {v.rating}
        </div>
      </div>
      <div className="p-5">
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-lg font-bold">{v.brand} {v.model}</h3>
          <span className="text-xs text-muted-foreground">{v.year}</span>
        </div>
        <div className="mb-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Fuel className="h-3 w-3" />{v.fuel}</span>
          <span className="flex items-center gap-1"><Users className="h-3 w-3" />{v.seats}</span>
          <span className="flex items-center gap-1"><Gauge className="h-3 w-3" />{v.mileage}</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Starting from</div>
            <div className="text-xl font-bold gradient-text">₹{v.pricePerDay}<span className="text-xs text-muted-foreground">/day</span></div>
          </div>
          <Button asChild size="sm" className="bg-gradient-brand shadow-glow">
            <Link to="/vehicles/$id" params={{ id: v.id }}>Book Now</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
