import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { Star, Fuel, Users, Gauge, Settings2, Palette, MapPin, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { vehicles } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/vehicles/$id")({
  loader: ({ params }) => {
    const v = vehicles.find((x) => x.id === params.id);
    if (!v) throw notFound();
    return v;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.brand} ${loaderData.model} — DrivoRent` : "Vehicle" },
      { name: "description", content: loaderData ? `Rent the ${loaderData.brand} ${loaderData.model} from ₹${loaderData.pricePerDay}/day.` : "Vehicle details." },
      { property: "og:title", content: loaderData ? `${loaderData.brand} ${loaderData.model}` : "Vehicle" },
      { property: "og:description", content: loaderData ? `Available now on DrivoRent.` : "Vehicle details" },
      ...(loaderData?.image ? [{ property: "og:image", content: loaderData.image }, { name: "twitter:image", content: loaderData.image }] : []),
    ],
  }),
  component: VehicleDetail,
});

function VehicleDetail() {
  const v = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const [plan, setPlan] = useState<"hour" | "day" | "week" | "month">("day");

  const priceMap = { hour: v.pricePerHour, day: v.pricePerDay, week: v.pricePerWeek, month: v.pricePerMonth };
  const labelMap = { hour: "hour", day: "day", week: "week", month: "month" };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Link to="/vehicles" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to vehicles
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass overflow-hidden rounded-3xl shadow-glass">
            <img src={v.images[img]} alt={v.model} className="aspect-[16/10] w-full object-cover" />
          </motion.div>
          <div className="mt-3 flex gap-3">
            {v.images.map((src: string, i: number) => (
              <button key={i} onClick={() => setImg(i)} className={`overflow-hidden rounded-xl border-2 transition ${img === i ? "border-primary" : "border-transparent"}`}>
                <img src={src} className="h-16 w-24 object-cover" />
              </button>
            ))}
          </div>

          <Tabs defaultValue="specs" className="mt-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            <TabsContent value="specs" className="glass mt-4 rounded-2xl p-6">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                <Spec icon={Fuel} label="Fuel" value={v.fuel} />
                <Spec icon={Gauge} label="Mileage" value={v.mileage} />
                <Spec icon={Settings2} label="Engine" value={v.engine} />
                <Spec icon={Settings2} label="Transmission" value={v.transmission} />
                <Spec icon={Users} label="Seats" value={String(v.seats)} />
                <Spec icon={Palette} label="Color" value={v.color} />
              </div>
            </TabsContent>
            <TabsContent value="features" className="glass mt-4 rounded-2xl p-6">
              <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
                {v.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <div className="grid h-6 w-6 place-items-center rounded-full bg-gradient-brand text-white"><Check className="h-3.5 w-3.5" /></div>
                    {f}
                  </li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="reviews" className="glass mt-4 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                <span className="text-2xl font-bold">{v.rating}</span>
                <span className="text-muted-foreground">Based on {v.reviews} reviews</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">All reviews are verified customer feedback from actual bookings.</p>
            </TabsContent>
          </Tabs>
        </div>

        <div className="lg:sticky lg:top-24 h-fit">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-6 shadow-elevated">
            <div className="flex items-center justify-between">
              <div>
                <Badge className="bg-gradient-brand text-white border-0">{v.category}</Badge>
                <h1 className="mt-2 text-2xl font-bold">{v.brand} {v.model}</h1>
                <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {v.location} · {v.year}
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-yellow-100 dark:bg-yellow-500/20 px-2 py-1 text-sm">
                <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                <span className="font-semibold">{v.rating}</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-4 gap-2">
              {(["hour", "day", "week", "month"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPlan(p)}
                  className={`rounded-xl border p-2 text-center text-xs transition ${
                    plan === p ? "border-primary bg-primary/10" : "border-border"
                  }`}
                >
                  <div className="font-semibold capitalize">{p}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">₹{priceMap[p]}</div>
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-muted/50 p-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Total</span>
                <span className="text-3xl font-bold gradient-text">₹{priceMap[plan]}</span>
              </div>
              <div className="text-right text-xs text-muted-foreground">per {labelMap[plan]}</div>
            </div>

            <Button size="lg" onClick={() => toast.success("Booking initiated!")} className="mt-4 w-full bg-gradient-brand shadow-glow" disabled={!v.available}>
              {v.available ? "Book Now" : "Unavailable"}
            </Button>

            <div className="mt-4 space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2"><Check className="h-3 w-3 text-primary" /> Free cancellation up to 24h</div>
              <div className="flex items-center gap-2"><Check className="h-3 w-3 text-primary" /> Insurance included</div>
              <div className="flex items-center gap-2"><Check className="h-3 w-3 text-primary" /> 24/7 roadside assistance</div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Spec({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-brand text-white"><Icon className="h-4 w-4" /></div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="font-semibold">{value}</div>
      </div>
    </div>
  );
}
