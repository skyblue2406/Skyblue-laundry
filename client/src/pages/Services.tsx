import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Shirt, Sparkles, Layers, Scissors, Building2, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Service } from "@shared/schema";

const iconMap: Record<string, React.ReactNode> = {
  Shirt: <Shirt className="h-6 w-6" />,
  Sparkles: <Sparkles className="h-6 w-6" />,
  Layers: <Layers className="h-6 w-6" />,
  Scissors: <Scissors className="h-6 w-6" />,
  Building2: <Building2 className="h-6 w-6" />,
  Droplets: <Droplets className="h-6 w-6" />,
};

export default function Services() {
  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Page header */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-background border-b py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="secondary" className="mb-3 text-primary bg-primary/10 border-primary/20">Our Services</Badge>
          <h1
            className="text-3xl md:text-4xl font-extrabold mb-3"
            style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          >
            Everything your wardrobe needs
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            From everyday wash-and-fold to delicate dry cleaning — we handle it all with free pickup and delivery.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-16 flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-12 w-12 rounded-lg" />
                    <Skeleton className="h-5 w-32 mt-3" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-3/4 mb-4" />
                    <Skeleton className="h-6 w-20" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-testid="services-grid"
            >
              {services?.map((service) => (
                <Card
                  key={service.id}
                  className="border-2 hover:border-primary/40 hover:shadow-md transition-all group"
                  data-testid={`card-service-${service.id}`}
                >
                  <CardContent className="pt-6">
                    <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                      {iconMap[service.icon] ?? <Sparkles className="h-6 w-6" />}
                    </div>
                    <h3
                      className="font-bold text-base mb-2"
                      style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
                    >
                      {service.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-primary text-base">{service.pricePerUnit}</span>
                        <span className="text-xs text-muted-foreground ml-1">{service.unitLabel}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-14">
            <p className="text-muted-foreground mb-5 text-sm">
              All services include free pickup and delivery in our service area.
            </p>
            <Button asChild size="lg" data-testid="button-services-book">
              <Link href="/book">
                Book a Service <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
