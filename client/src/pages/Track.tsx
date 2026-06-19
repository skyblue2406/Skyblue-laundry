import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Package, Truck, Sparkles, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Order, OrderStatus } from "@shared/schema";

const statusConfig: Record<
  OrderStatus,
  { label: string; color: string; icon: React.ReactNode; step: number }
> = {
  scheduled: { label: "Scheduled", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200", icon: <Clock className="h-4 w-4" />, step: 1 },
  picked_up: { label: "Picked Up", color: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-200", icon: <Truck className="h-4 w-4" />, step: 2 },
  cleaning: { label: "In Cleaning", color: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200", icon: <Sparkles className="h-4 w-4" />, step: 3 },
  ready: { label: "Ready for Delivery", color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200", icon: <Package className="h-4 w-4" />, step: 4 },
  delivered: { label: "Delivered", color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200", icon: <CheckCircle2 className="h-4 w-4" />, step: 5 },
};

const timelineSteps: { key: OrderStatus; label: string; desc: string }[] = [
  { key: "scheduled", label: "Scheduled", desc: "Pickup appointment confirmed" },
  { key: "picked_up", label: "Picked Up", desc: "Your items are on their way to us" },
  { key: "cleaning", label: "In Cleaning", desc: "Expert care in progress" },
  { key: "ready", label: "Ready", desc: "Cleaned and packed for delivery" },
  { key: "delivered", label: "Delivered", desc: "Back at your door, fresh & clean" },
];

export default function Track() {
  const [inputValue, setInputValue] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Pre-fill from URL query param
  useEffect(() => {
    const hash = window.location.hash;
    const qParam = new URLSearchParams(hash.split("?")[1] || "").get("q");
    if (qParam) {
      setInputValue(qParam);
      setSearchQuery(qParam);
    }
  }, []);

  const { data: order, isLoading, isError, error } = useQuery<Order>({
    queryKey: ["/api/orders/track", searchQuery],
    queryFn: async () => {
      const res = await fetch(`/api/orders/track/${encodeURIComponent(searchQuery)}`);
      if (!res.ok) throw new Error("Order not found");
      return res.json();
    },
    enabled: searchQuery.length > 0,
    retry: false,
  });

  const handleSearch = () => {
    setSearchQuery(inputValue.trim().toUpperCase());
  };

  const currentStep = order ? statusConfig[order.status as OrderStatus]?.step ?? 1 : 0;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section className="bg-gradient-to-br from-primary/5 via-background to-background border-b py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="secondary" className="mb-3 text-primary bg-primary/10 border-primary/20">Order Tracker</Badge>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3" style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}>
            Track Your Order
          </h1>
          <p className="text-muted-foreground max-w-sm mx-auto mb-8">
            Enter your confirmation number (e.g. SB-12345) to see real-time status.
          </p>

          <div className="max-w-md mx-auto flex gap-2">
            <Input
              placeholder="SB-12345"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="text-center font-mono text-base"
              data-testid="input-confirmation-number"
            />
            <Button
              onClick={handleSearch}
              disabled={isLoading || !inputValue.trim()}
              data-testid="button-track-search"
            >
              <Search className="h-4 w-4 mr-2" />
              Track
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 flex-1">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">

          {isLoading && (
            <div className="text-center py-12 text-muted-foreground">
              <div className="animate-spin h-8 w-8 rounded-full border-2 border-primary border-t-transparent mx-auto mb-3" />
              Searching for your order...
            </div>
          )}

          {isError && searchQuery && (
            <Card className="border-destructive/30 bg-destructive/5 text-center py-8">
              <CardContent>
                <div className="text-2xl mb-2">🔍</div>
                <h3 className="font-bold mb-1">Order Not Found</h3>
                <p className="text-sm text-muted-foreground">
                  No order found for <strong>{searchQuery}</strong>. Check the number and try again.
                </p>
              </CardContent>
            </Card>
          )}

          {order && (
            <div className="space-y-6" data-testid="order-tracking-result">
              {/* Status banner */}
              <Card className="border-2 border-primary/20">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1 font-medium uppercase tracking-wide">Confirmation Number</div>
                      <div className="text-xl font-bold text-primary font-mono" data-testid="text-order-confirmation">
                        {order.confirmationNumber}
                      </div>
                    </div>
                    <Badge
                      className={`${statusConfig[order.status as OrderStatus]?.color} flex items-center gap-1.5 px-3 py-1`}
                      data-testid="status-order-badge"
                    >
                      {statusConfig[order.status as OrderStatus]?.icon}
                      {statusConfig[order.status as OrderStatus]?.label}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-5 pt-5 border-t text-sm">
                    <div>
                      <div className="text-muted-foreground text-xs mb-0.5">Customer</div>
                      <div className="font-medium" data-testid="text-order-customer">{order.customerName}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs mb-0.5">Pickup Date</div>
                      <div className="font-medium">{order.pickupDate}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs mb-0.5">Items</div>
                      <div className="font-medium">{order.itemCount} items</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-sm mb-5 uppercase tracking-wide text-muted-foreground">Order Timeline</h3>
                  <div className="space-y-0">
                    {timelineSteps.map((step, i) => {
                      const stepNum = statusConfig[step.key]?.step ?? 0;
                      const isCompleted = stepNum < currentStep;
                      const isCurrent = stepNum === currentStep;
                      const isPending = stepNum > currentStep;

                      return (
                        <div key={step.key} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                isCompleted ? "bg-primary text-white" :
                                isCurrent ? "bg-primary/10 border-2 border-primary text-primary" :
                                "bg-muted text-muted-foreground"
                              }`}
                              data-testid={`status-step-${step.key}`}
                            >
                              {isCompleted ? (
                                <CheckCircle2 className="h-4 w-4" />
                              ) : (
                                <span className="text-xs font-bold">{stepNum}</span>
                              )}
                            </div>
                            {i < timelineSteps.length - 1 && (
                              <div className={`w-0.5 flex-1 my-1 ${stepNum < currentStep ? "bg-primary" : "bg-border"}`} style={{ minHeight: "2rem" }} />
                            )}
                          </div>
                          <div className={`pb-6 ${i === timelineSteps.length - 1 ? "" : ""}`}>
                            <div className={`font-semibold text-sm ${isPending ? "text-muted-foreground" : "text-foreground"}`}>
                              {step.label}
                              {isCurrent && (
                                <Badge className="ml-2 text-xs bg-primary/10 text-primary border-primary/20">Current</Badge>
                              )}
                            </div>
                            <div className="text-xs text-muted-foreground mt-0.5">{step.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Address */}
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-sm mb-4 uppercase tracking-wide text-muted-foreground">Addresses</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground">Pickup</div>
                        <div className="font-medium">{order.pickupAddress}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs text-muted-foreground">Delivery</div>
                        <div className="font-medium">{order.deliveryAddress}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {!searchQuery && !isLoading && (
            <div className="text-center py-16 text-muted-foreground">
              <div className="text-5xl mb-4">📦</div>
              <p className="text-base font-medium mb-1">Enter your confirmation number above</p>
              <p className="text-sm">You received it after booking your pickup</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
