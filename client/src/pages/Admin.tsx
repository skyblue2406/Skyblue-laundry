import { useQuery, useMutation } from "@tanstack/react-query";
import { Settings, Clock, Truck, Sparkles, Package, CheckCircle2, User, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Navbar from "@/components/Navbar";
import type { Order, OrderStatus } from "@shared/schema";

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: React.ReactNode }> = {
  scheduled: { label: "Scheduled", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300", icon: <Clock className="h-3.5 w-3.5" /> },
  picked_up: { label: "Picked Up", color: "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300", icon: <Truck className="h-3.5 w-3.5" /> },
  cleaning: { label: "In Cleaning", color: "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300", icon: <Sparkles className="h-3.5 w-3.5" /> },
  ready: { label: "Ready", color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300", icon: <Package className="h-3.5 w-3.5" /> },
  delivered: { label: "Delivered", color: "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
};

const statusOrder: OrderStatus[] = ["scheduled", "picked_up", "cleaning", "ready", "delivered"];

function statusStats(orders: Order[]) {
  return statusOrder.map((s) => ({
    status: s,
    count: orders.filter((o) => o.status === s).length,
    ...statusConfig[s],
  }));
}

export default function Admin() {
  const { toast } = useToast();

  const { data: orders, isLoading } = useQuery<Order[]>({
    queryKey: ["/api/admin/orders"],
  });

  const mutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: OrderStatus }) => {
      return await apiRequest("PATCH", `/api/admin/orders/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/orders"] });
      toast({ title: "Status updated" });
    },
    onError: () => {
      toast({ title: "Update failed", variant: "destructive" });
    },
  });

  const stats = orders ? statusStats(orders) : [];
  const totalOrders = orders?.length ?? 0;
  const activeOrders = orders?.filter((o) => o.status !== "delivered").length ?? 0;

  return (
    <div className="flex flex-col min-h-screen bg-muted/30">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 w-full flex-1">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold" style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}>
              Admin Dashboard
            </h1>
            <p className="text-xs text-muted-foreground">Sky-Blue Laundry — Order Management</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          <Card className="border col-span-2 md:col-span-1">
            <CardHeader className="pb-1 pt-4 px-4">
              <CardTitle className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Total Orders</CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-4">
              <div className="text-2xl font-extrabold" data-testid="text-total-orders">{totalOrders}</div>
              <div className="text-xs text-muted-foreground">{activeOrders} active</div>
            </CardContent>
          </Card>
          {stats.map((s) => (
            <Card key={s.status} className="border">
              <CardHeader className="pb-1 pt-4 px-4">
                <CardTitle className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{s.label}</CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <div className="text-2xl font-extrabold" data-testid={`text-stat-${s.status}`}>{s.count}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Orders table */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base">All Orders</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-6 space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full rounded-lg" />
                ))}
              </div>
            ) : orders?.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Package className="h-10 w-10 mx-auto mb-3 opacity-30" />
                <p className="font-medium">No orders yet</p>
                <p className="text-sm">Orders will appear here once customers book.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/40 text-xs text-muted-foreground uppercase tracking-wide">
                      <th className="text-left py-3 px-4 font-medium">Confirmation</th>
                      <th className="text-left py-3 px-4 font-medium">Customer</th>
                      <th className="text-left py-3 px-4 font-medium hidden sm:table-cell">Pickup Date</th>
                      <th className="text-left py-3 px-4 font-medium hidden md:table-cell">Items</th>
                      <th className="text-left py-3 px-4 font-medium">Status</th>
                      <th className="text-left py-3 px-4 font-medium">Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {orders?.map((order) => (
                      <tr
                        key={order.id}
                        className="hover:bg-muted/20 transition-colors"
                        data-testid={`row-order-${order.id}`}
                      >
                        <td className="py-3 px-4">
                          <span className="font-mono font-bold text-primary text-xs">
                            {order.confirmationNumber}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                              <User className="h-3.5 w-3.5" />
                            </div>
                            <div>
                              <div className="font-medium leading-tight">{order.customerName}</div>
                              <div className="text-xs text-muted-foreground">{order.customerEmail}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 hidden sm:table-cell">
                          <div className="flex items-center gap-1.5 text-muted-foreground">
                            <CalendarDays className="h-3.5 w-3.5" />
                            <span>{order.pickupDate}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 hidden md:table-cell">
                          <span className="font-medium">{order.itemCount}</span>
                        </td>
                        <td className="py-3 px-4">
                          <Badge
                            className={`${statusConfig[order.status as OrderStatus]?.color} flex items-center gap-1 w-fit`}
                            data-testid={`status-badge-${order.id}`}
                          >
                            {statusConfig[order.status as OrderStatus]?.icon}
                            <span>{statusConfig[order.status as OrderStatus]?.label}</span>
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <Select
                            defaultValue={order.status}
                            onValueChange={(val) => mutation.mutate({ id: order.id, status: val as OrderStatus })}
                            disabled={mutation.isPending}
                          >
                            <SelectTrigger
                              className="h-8 text-xs w-36"
                              data-testid={`select-status-${order.id}`}
                            >
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="scheduled">Scheduled</SelectItem>
                              <SelectItem value="picked_up">Picked Up</SelectItem>
                              <SelectItem value="cleaning">In Cleaning</SelectItem>
                              <SelectItem value="ready">Ready</SelectItem>
                              <SelectItem value="delivered">Delivered</SelectItem>
                            </SelectContent>
                          </Select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
