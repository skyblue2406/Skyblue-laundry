import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, CalendarDays, MapPin, User, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Service, Order } from "@shared/schema";

const bookingSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Please enter a valid email"),
  customerPhone: z.string().min(10, "Please enter a valid phone number"),
  serviceId: z.number({ required_error: "Please select a service" }),
  itemCount: z.number().min(1, "At least 1 item required").max(200),
  pickupAddress: z.string().min(5, "Please enter your pickup address"),
  deliveryAddress: z.string().min(5, "Please enter your delivery address"),
  pickupDate: z.string().min(1, "Please select a pickup date"),
  pickupTime: z.string().min(1, "Please select a time slot"),
  specialInstructions: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

const timeSlots = [
  "7:00 AM – 9:00 AM",
  "9:00 AM – 11:00 AM",
  "11:00 AM – 1:00 PM",
  "1:00 PM – 3:00 PM",
  "3:00 PM – 5:00 PM",
  "5:00 PM – 7:00 PM",
];

const steps = [
  { num: 1, label: "Your Info", icon: <User className="h-4 w-4" /> },
  { num: 2, label: "Service", icon: <Package className="h-4 w-4" /> },
  { num: 3, label: "Schedule", icon: <CalendarDays className="h-4 w-4" /> },
];

export default function Book() {
  const { toast } = useToast();
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const { data: services, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const form = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      itemCount: 1,
      pickupAddress: "",
      deliveryAddress: "",
      pickupDate: "",
      pickupTime: "",
      specialInstructions: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: BookingForm) => {
      return await apiRequest("POST", "/api/orders", data);
    },
    onSuccess: async (res) => {
      const order = await res.json();
      setConfirmedOrder(order);
    },
    onError: () => {
      toast({ title: "Booking failed", description: "Please try again.", variant: "destructive" });
    },
  });

  const onSubmit = (data: BookingForm) => {
    mutation.mutate(data);
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  if (confirmedOrder) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1 flex items-center justify-center py-16 px-4">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-extrabold mb-2" style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}>
              Pickup Scheduled!
            </h2>
            <p className="text-muted-foreground mb-6">
              Your order has been confirmed. Save your confirmation number below.
            </p>
            <Card className="border-2 border-primary/20 mb-6">
              <CardContent className="pt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Confirmation #</span>
                  <span className="font-bold text-primary text-base" data-testid="text-confirmation-number">
                    {confirmedOrder.confirmationNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Pickup Date</span>
                  <span className="font-medium">{confirmedOrder.pickupDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time Slot</span>
                  <span className="font-medium">{confirmedOrder.pickupTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge className="bg-primary/10 text-primary border-primary/20">Scheduled</Badge>
                </div>
              </CardContent>
            </Card>
            <div className="flex flex-col gap-2">
              <Button asChild data-testid="button-track-order">
                <a href={`/#/track?q=${confirmedOrder.confirmationNumber}`}>Track This Order</a>
              </Button>
              <Button variant="outline" onClick={() => { setConfirmedOrder(null); form.reset(); }}>
                Book Another
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <section className="bg-gradient-to-br from-primary/5 via-background to-background border-b py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <Badge variant="secondary" className="mb-3 text-primary bg-primary/10 border-primary/20">Booking</Badge>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3" style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}>
            Schedule a Pickup
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Fill out the form below and we'll handle the rest. Free first pickup.
          </p>

          {/* Steps indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {steps.map((step, i) => (
              <div key={step.num} className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-card border rounded-full px-3 py-1.5 text-xs font-medium">
                  {step.icon}
                  {step.label}
                </div>
                {i < steps.length - 1 && <div className="h-px w-4 bg-border" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 flex-1">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

              {/* Contact info */}
              <Card>
                <CardContent className="pt-6">
                  <h2 className="font-bold text-base mb-5 flex items-center gap-2">
                    <User className="h-4 w-4 text-primary" /> Contact Information
                  </h2>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Jane Smith" data-testid="input-customer-name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="customerEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="jane@example.com" data-testid="input-customer-email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="customerPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="(443) 555-0190" data-testid="input-customer-phone" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Service selection */}
              <Card>
                <CardContent className="pt-6">
                  <h2 className="font-bold text-base mb-5 flex items-center gap-2">
                    <Package className="h-4 w-4 text-primary" /> Service Details
                  </h2>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="serviceId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Type</FormLabel>
                          <Select
                            onValueChange={(val) => field.onChange(Number(val))}
                            disabled={servicesLoading}
                          >
                            <FormControl>
                              <SelectTrigger data-testid="select-service">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {services?.map((s) => (
                                <SelectItem key={s.id} value={String(s.id)}>
                                  {s.name} — {s.pricePerUnit} {s.unitLabel}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="itemCount"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Estimated Item Count</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min={1}
                              max={200}
                              data-testid="input-item-count"
                              {...field}
                              onChange={(e) => field.onChange(Number(e.target.value))}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="specialInstructions"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Special Instructions <span className="text-muted-foreground">(optional)</span></FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Stain notes, fabric sensitivities, special folding preferences..."
                              rows={3}
                              data-testid="input-special-instructions"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Addresses & Schedule */}
              <Card>
                <CardContent className="pt-6">
                  <h2 className="font-bold text-base mb-5 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Pickup & Delivery
                  </h2>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="pickupAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pickup Address</FormLabel>
                          <FormControl>
                            <Input placeholder="123 Main St, Odenton, MD 21113" data-testid="input-pickup-address" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="deliveryAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Delivery Address</FormLabel>
                          <FormControl>
                            <Input placeholder="Same as pickup, or different address" data-testid="input-delivery-address" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="pickupDate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Pickup Date</FormLabel>
                            <FormControl>
                              <Input type="date" min={minDate} data-testid="input-pickup-date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="pickupTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Time Slot</FormLabel>
                            <Select onValueChange={field.onChange}>
                              <FormControl>
                                <SelectTrigger data-testid="select-pickup-time">
                                  <SelectValue placeholder="Select time" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {timeSlots.map((slot) => (
                                  <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={mutation.isPending}
                data-testid="button-submit-booking"
              >
                {mutation.isPending ? "Scheduling..." : "Confirm Pickup Booking"}
              </Button>
            </form>
          </Form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
