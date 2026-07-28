import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, HelpCircle, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/support")({
  component: SupportPage,
});

function SupportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Support</h1>
        <p className="text-muted-foreground">We're here to help, 24/7</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { icon: MessageCircle, t: "Live chat", d: "Chat with our support team", cta: "Start chat" },
          { icon: Ticket, t: "Raise a ticket", d: "For complex issues", cta: "New ticket" },
          { icon: HelpCircle, t: "Help center", d: "Browse our knowledge base", cta: "Browse" },
        ].map((s) => (
          <div key={s.t} className="glass rounded-2xl p-6 shadow-glass">
            <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-brand text-white"><s.icon className="h-5 w-5" /></div>
            <div className="font-semibold">{s.t}</div>
            <div className="text-sm text-muted-foreground">{s.d}</div>
            <Button variant="outline" size="sm" className="mt-4">{s.cta}</Button>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 shadow-glass">
        <h2 className="mb-4 text-lg font-semibold">FAQs</h2>
        <Accordion type="single" collapsible>
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`i-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
