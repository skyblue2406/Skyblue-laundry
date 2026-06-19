import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import { eq } from "drizzle-orm";
import {
  services, orders,
  type Service, type InsertService,
  type Order, type InsertOrder, type OrderStatus
} from "@shared/schema";

const sqlite = new Database("data.db");
export const db = drizzle(sqlite);

// Create tables
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price_per_unit TEXT NOT NULL,
    unit_label TEXT NOT NULL,
    icon TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    confirmation_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    service_id INTEGER NOT NULL,
    item_count INTEGER NOT NULL,
    pickup_address TEXT NOT NULL,
    delivery_address TEXT NOT NULL,
    pickup_date TEXT NOT NULL,
    pickup_time TEXT NOT NULL,
    special_instructions TEXT,
    status TEXT NOT NULL DEFAULT 'scheduled',
    created_at INTEGER NOT NULL
  );
`);

// Seed services if empty
const existing = db.select().from(services).all();
if (existing.length === 0) {
  db.insert(services).values([
    { name: "Wash & Fold", description: "Full-service wash, dry, and fold for everyday laundry", pricePerUnit: "$2.50", unitLabel: "per lb", icon: "Shirt" },
    { name: "Dry Cleaning", description: "Professional dry cleaning for suits, dresses, and delicates", pricePerUnit: "$12.00", unitLabel: "per item", icon: "Sparkles" },
    { name: "Linens & Bedding", description: "Deep-clean for sheets, comforters, duvet covers, and towels", pricePerUnit: "$18.00", unitLabel: "per set", icon: "Layers" },
    { name: "Alterations & Repairs", description: "Hemming, resizing, button replacement, and fabric repairs", pricePerUnit: "$15.00", unitLabel: "per item", icon: "Scissors" },
    { name: "Commercial Laundry", description: "High-volume service for restaurants, hotels, and spas", pricePerUnit: "Custom", unitLabel: "quote", icon: "Building2" },
    { name: "Stain Treatment", description: "Specialized stain removal and pre-treatment service", pricePerUnit: "$8.00", unitLabel: "per item", icon: "Droplets" },
  ]).run();
}

export interface IStorage {
  // Services
  getServices(): Service[];
  getService(id: number): Service | undefined;

  // Orders
  createOrder(data: InsertOrder): Order;
  getOrderByConfirmation(confirmationNumber: string): Order | undefined;
  getAllOrders(): Order[];
  updateOrderStatus(id: number, status: OrderStatus): Order | undefined;
}

export class Storage implements IStorage {
  getServices(): Service[] {
    return db.select().from(services).all();
  }

  getService(id: number): Service | undefined {
    return db.select().from(services).where(eq(services.id, id)).get();
  }

  createOrder(data: InsertOrder): Order {
    const confirmationNumber = `SB-${String(Date.now()).slice(-5)}`;
    const result = db.insert(orders).values({
      ...data,
      confirmationNumber,
      status: "scheduled",
      createdAt: Math.floor(Date.now() / 1000),
    }).returning().get();
    return result;
  }

  getOrderByConfirmation(confirmationNumber: string): Order | undefined {
    return db.select().from(orders).where(eq(orders.confirmationNumber, confirmationNumber)).get();
  }

  getAllOrders(): Order[] {
    return db.select().from(orders).all();
  }

  updateOrderStatus(id: number, status: OrderStatus): Order | undefined {
    return db.update(orders).set({ status }).where(eq(orders.id, id)).returning().get();
  }
}

export const storage = new Storage();
