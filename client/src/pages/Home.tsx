import { Link } from "wouter";
import { ArrowRight, Truck, Sparkles, Clock, Leaf, Star, CheckCircle2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const steps = [
  {
    number: "01",
    title: "We Supply",
    desc: "We provide everything needed — bags, hangers, and eco-friendly packaging at no upfront cost.",
    icon: "📦",
  },
  {
    number: "02",
    title: "We Pick Up",
    desc: "Schedule a time and we come to you. No trips to the dry cleaner required.",
    icon: "🚐",
  },
  {
    number: "03",
    title: "We Clean",
    desc: "Every item is hygienically cleaned with eco-certified products and expert care.",
    icon: "✨",
  },
  {
    number: "04",
    title: "We Deliver",
    desc: "Fresh, folded, and on time. Delivered back to your door on schedule.",
    icon: "📬",
  },
];

const highlights = [
  { icon: <Clock className="h-5 w-5" />, title: "48-Hour Turnaround", desc: "Fast, reliable service guaranteed" },
  { icon: <Truck className="h-5 w-5" />, title: "Free Pickup & Delivery", desc: "No hidden fees or trip charges" },
  { icon: <Leaf className="h-5 w-5" />, title: "Eco-Friendly", desc: "Green-certified cleaning products" },
  { icon: <Sparkles className="h-5 w-5" />, title: "Hygiene Certified", desc: "Commercial-grade sanitation standards" },
];

const testimonials = [
  { name: "Marcus T.", location: "Odenton, MD", rating: 5, text: "Sky-Blue has completely changed my routine. I schedule a pickup Sunday night and everything is back by Tuesday, perfectly folded." },
  { name: "Priya S.", location: "Columbia, MD", rating: 5, text: "The dry cleaning quality is exceptional. My suits come back looking brand new every time. Highly recommend." },
  { name: "James W.", location: "Annapolis, MD", rating: 5, text: "Used them for our restaurant linens. Professional, reliable, and the price is fair. Exactly what we needed." },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-blue-50 dark:from-primary/10 dark:via-background dark:to-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-5 text-primary bg-primary/10 border-primary/20">
              ✦ Free pickup & delivery in Maryland
            </Badge>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-none"
              style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
            >
              We take the<br />
              <span className="text-primary">worry away.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Premium laundry and dry-cleaning with free door-to-door pickup. Eco-friendly, hygiene-certified, and back in 48 hours.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="font-semibold" data-testid="button-hero-book">
                <Link href="/book">
                  Schedule a Pickup <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" data-testid="button-hero-services">
                <Link href="/services">View Services</Link>
              </Button>
            </div>
            <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> No contracts</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> Cancel anytime</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-primary" /> Free first pickup</span>
            </div>
          </div>
        </div>

        {/* Decorative blob */}
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute bottom-0 right-24 w-64 h-64 rounded-full bg-blue-300/10 blur-3xl pointer-events-none"
        />
      </section>

      {/* Highlights */}
      <section className="py-12 border-y bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.title} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary flex-shrink-0">{h.icon}</div>
                <div>
                  <div className="font-semibold text-sm text-foreground">{h.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{h.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <Badge variant="secondary" className="mb-3 text-primary bg-primary/10 border-primary/20">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}>
              As simple as 1, 2, 3, 4.
            </h2>
            <p className="text-muted-foreground mt-3 max-w-md mx-auto">
              Our end-to-end service means you never lift a finger.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.number} className="relative">
                <Card className="h-full border-2 hover:border-primary/40 transition-colors">
                  <CardContent className="pt-6 pb-6">
                    <div className="text-3xl mb-4">{step.icon}</div>
                    <div className="text-xs font-bold text-primary/60 mb-1 uppercase tracking-widest">{step.number}</div>
                    <h3 className="font-bold text-base mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </CardContent>
                </Card>
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ChevronRight className="h-6 w-6 text-primary/40" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild size="lg" data-testid="button-hiw-book">
              <Link href="/book">Get Started Today <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-3 text-primary bg-primary/10 border-primary/20">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}>
              What our customers say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-2">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">"{t.text}"</p>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2
            className="text-3xl md:text-4xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          >
            Ready for fresh laundry without the hassle?
          </h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Schedule your first pickup today — it's free.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="secondary" className="font-semibold" data-testid="button-cta-book">
              <Link href="/book">Schedule a Free Pickup <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-white border-white/50 hover:bg-white/10" data-testid="button-cta-track">
              <Link href="/track">Track an Order</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
