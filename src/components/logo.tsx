import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Car } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2 group", className)}>
      <motion.div
        whileHover={{ rotate: -8, scale: 1.05 }}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-brand shadow-glow"
      >
        <Car className="h-5 w-5 text-white" />
      </motion.div>
      <span className={cn("text-lg font-bold tracking-tight", dark ? "text-white" : "text-foreground")}>
        Drivo<span className="gradient-text">Rent</span>
      </span>
    </Link>
  );
}
