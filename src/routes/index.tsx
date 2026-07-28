import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  Search, MapPin, Calendar, Shield, Zap, Award, Headphones, ArrowRight, Star,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { vehicles, reviews, locations, faqs } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DrivoRent — Premium Car & Bike Rentals Across India" },
      { name: "description", content: "Rent premium cars and bikes by the hour, day, week, or month. Instant booking, verified fleet, 24/7 support." },
      { property: "og:title", content: "DrivoRent — Premium Car & Bike Rentals Across India" },
      { property: "og:description", content: "Rent premium cars and bikes by the hour, day, week, or month. Instant booking, verified fleet, 24/7 support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  const cars = vehicles.filter((v) => v.type === "car").slice(0, 3);
  const bikes = vehicles.filter((v) => v.type === "bike").slice(0, 3);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10 bg-gradient-hero" />
        <div className="absolute inset-0 -z-10 opacity-30" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.7 0.22 235 / 0.6), transparent 40%), radial-gradient(circle at 80% 60%, oklch(0.55 0.19 255 / 0.6), transparent 40%)",
        }} />
        <div className="mx-auto max-w-7xl px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl text-center text-white">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur">
              <Zap className="h-3 w-3" /> Instant booking · No paperwork
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Drive your <span className="bg-gradient-to-r from-blue-300 to-cyan-200 bg-clip-text text-transparent">next journey</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
              Premium cars and bikes across 25+ cities. Verified fleet, transparent pricing, and 24/7 roadside assistance.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-dark mx-auto mt-10 max-w-5xl rounded-3xl p-4 shadow-elevated md:p-6"
          >
            <div className="grid gap-3 md:grid-cols-[1.3fr_1fr_1fr_auto]">
              <Field icon={MapPin} label="Pickup location" placeholder="City or airport" />
              <Field icon={Calendar} label="Pickup" placeholder="Date & time" type="datetime-local" />
              <Field icon={Calendar} label="Return" placeholder="Date & time" type="datetime-local" />
              <Button asChild size="lg" className="h-full bg-gradient-brand shadow-glow">
                <Link to="/vehicles"><Search className="mr-2 h-4 w-4" /> Search</Link>
              </Button>
            </div>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 gap-6 text-center text-white md:grid-cols-4">
            {[
              { n: "10K+", l: "Happy customers" },
              { n: "500+", l: "Vehicles" },
              { n: "25+", l: "Cities" },
              { n: "4.9★", l: "Average rating" },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}>
                <div className="text-3xl font-bold">{s.n}</div>
                <div className="text-sm text-white/70">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <Section title="Featured Cars" subtitle="Handpicked premium cars for every occasion">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((v, i) => <VehicleCard key={v.id} v={v} index={i} />)}
        </div>
      </Section>

      {/* Featured Bikes */}
      <Section title="Featured Bikes" subtitle="From city scooters to superbikes">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bikes.map((v, i) => <VehicleCard key={v.id} v={v} index={i} />)}
        </div>
      </Section>

      {/* Why choose us */}
      <Section title="Why choose DrivoRent" subtitle="Built for a seamless rental experience">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Shield, t: "Fully Insured", d: "Every ride comes with comprehensive insurance coverage." },
            { icon: Zap, t: "Instant Booking", d: "Book in 60 seconds. No paperwork, no waiting." },
            { icon: Award, t: "Verified Fleet", d: "Every vehicle inspected & sanitized before pickup." },
            { icon: Headphones, t: "24/7 Support", d: "Round the clock roadside assistance across India." },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 shadow-glass"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand shadow-glow">
                <f.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mb-2 font-semibold">{f.t}</h3>
              <p className="text-sm text-muted-foreground">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Reviews */}
      <Section title="Loved by riders" subtitle="Real reviews from real customers">
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-6 shadow-glass"
            >
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, k) => <Star key={k} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-sm text-foreground/80">"{r.comment}"</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-brand text-sm font-semibold text-white">{r.avatar}</div>
                <div>
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">Verified customer</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Locations */}
      <Section title="Popular locations" subtitle="Available in cities across India">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {locations.map((loc, i) => (
            <motion.a
              key={loc.name}
              href="#"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              className="glass flex flex-col items-center rounded-2xl p-5 text-center shadow-glass"
            >
              <div className="text-4xl">{loc.image}</div>
              <div className="mt-2 font-semibold">{loc.name}</div>
              <div className="text-xs text-muted-foreground">{loc.vehicles} vehicles</div>
            </motion.a>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section title="Frequently asked questions" subtitle="Everything you need to know">
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="glass rounded-2xl px-6 shadow-glass">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 text-center text-white md:p-16"
        >
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: "radial-gradient(circle at 30% 30%, oklch(0.7 0.22 235 / 0.5), transparent 50%)",
          }} />
          <div className="relative">
            <h2 className="text-3xl font-bold md:text-5xl">Ready to hit the road?</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">Join thousands of happy customers renting with DrivoRent every day.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
                <Link to="/register">Create free account <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                <Link to="/vehicles">Browse fleet</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
      </motion.div>
      {children}
    </section>
  );
}

function Field({ icon: Icon, label, placeholder, type = "text" }: { icon: any; label: string; placeholder: string; type?: string }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-left backdrop-blur border border-white/10">
      <Icon className="h-5 w-5 text-white/70" />
      <div className="flex-1 min-w-0">
        <div className="text-xs text-white/60">{label}</div>
        <input type={type} placeholder={placeholder} className="w-full bg-transparent text-sm text-white placeholder:text-white/40 outline-none" />
      </div>
    </label>
  );
}
