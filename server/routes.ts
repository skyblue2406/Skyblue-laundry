import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema, orderStatuses } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(_httpServer: Server, app: Express) {

  // GET all services
  app.get("/api/services", (_req, res) => {
    const services = storage.getServices();
    res.json(services);
  });

  // GET single service
  app.get("/api/services/:id", (req, res) => {
    const service = storage.getService(Number(req.params.id));
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.json(service);
  });

  // POST create order
  app.post("/api/orders", (req, res) => {
    try {
      const data = insertOrderSchema.parse(req.body);
      const order = storage.createOrder(data);
      res.status(201).json(order);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: err.errors });
      }
      res.status(500).json({ message: "Server error" });
    }
  });

  // GET order by confirmation number
  app.get("/api/orders/track/:confirmationNumber", (req, res) => {
    const order = storage.getOrderByConfirmation(req.params.confirmationNumber.toUpperCase());
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  });

  // GET all orders (admin)
  app.get("/api/admin/orders", (_req, res) => {
    const allOrders = storage.getAllOrders();
    res.json(allOrders);
  });

  // PATCH update order status (admin)
  app.patch("/api/admin/orders/:id/status", (req, res) => {
    const { status } = req.body;
    if (!orderStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const updated = storage.updateOrderStatus(Number(req.params.id), status);
    if (!updated) return res.status(404).json({ message: "Order not found" });
    res.json(updated);
  });

}
