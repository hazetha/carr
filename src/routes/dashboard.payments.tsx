import { createFileRoute } from "@tanstack/react-router";
import { CreditCard, Smartphone, Building2, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/payments")({
  component: PaymentsPage,
});

const methods = [
  { name: "UPI", icon: Smartphone, desc: "Instant payment via UPI" },
  { name: "Credit Card", icon: CreditCard, desc: "Visa, Mastercard, Amex" },
  { name: "Debit Card", icon: CreditCard, desc: "All major bank cards" },
  { name: "Net Banking", icon: Building2, desc: "50+ banks supported" },
  { name: "Wallet", icon: Wallet, desc: "Paytm, PhonePe, GPay" },
];

const history = [
  { id: "PAY001", date: "2026-07-20", vehicle: "Honda City", amount: 4800, method: "UPI", status: "Success" },
  { id: "PAY002", date: "2026-07-15", vehicle: "Kawasaki Ninja", amount: 1800, method: "Credit Card", status: "Success" },
  { id: "PAY003", date: "2026-07-10", vehicle: "Maruti Swift", amount: 1500, method: "Wallet", status: "Success" },
];

function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Payments</h1>
        <p className="text-muted-foreground">Manage payment methods and view history</p>
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Payment methods</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {methods.map((m) => (
            <div key={m.name} className="glass flex items-center gap-3 rounded-2xl p-4 shadow-glass">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-brand text-white"><m.icon className="h-5 w-5" /></div>
              <div className="min-w-0">
                <div className="font-semibold">{m.name}</div>
                <div className="text-xs text-muted-foreground">{m.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Payment history</h2>
        <div className="glass overflow-hidden rounded-2xl shadow-glass">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">Method</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id} className="border-t border-border">
                    <td className="px-4 py-3 font-mono text-xs">{h.id}</td>
                    <td className="px-4 py-3 text-muted-foreground">{h.date}</td>
                    <td className="px-4 py-3 font-medium">{h.vehicle}</td>
                    <td className="px-4 py-3">{h.method}</td>
                    <td className="px-4 py-3 font-semibold">₹{h.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right"><Button variant="ghost" size="sm">Download</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
