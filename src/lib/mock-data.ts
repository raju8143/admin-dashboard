export type UserRole = "admin" | "manager" | "user";
export type UserStatus = "active" | "inactive" | "suspended";
export type SaleStatus = "completed" | "pending" | "refunded" | "cancelled";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  avatarUrl: string | null;
}

export interface Sale {
  id: number;
  orderNumber: string;
  customer: string;
  amount: number;
  status: SaleStatus;
  product: string;
  date: string;
}

export interface ActivityItem {
  id: number;
  type: string;
  message: string;
  timestamp: string;
  user: string;
}

const now = new Date();
const daysAgo = (d: number) => new Date(now.getTime() - d * 86400000).toISOString();

export const MOCK_USERS: User[] = [
 { id: 13, name: "Arjun Reddy", email: "arjun@demo.com", role: "admin", status: "active", createdAt: daysAgo(200), avatarUrl: null },
{ id: 14, name: "Neha Sharma", email: "neha@demo.com", role: "manager", status: "active", createdAt: daysAgo(180), avatarUrl: null },
{ id: 15, name: "Rahul Verma", email: "rahul@demo.com", role: "user", status: "active", createdAt: daysAgo(160), avatarUrl: null },
{ id: 16, name: "Priya Nair", email: "priya@demo.com", role: "user", status: "inactive", createdAt: daysAgo(140), avatarUrl: null },
{ id: 17, name: "Vikram Singh", email: "vikram@demo.com", role: "manager", status: "active", createdAt: daysAgo(120), avatarUrl: null },
{ id: 18, name: "Ananya Gupta", email: "ananya@demo.com", role: "user", status: "suspended", createdAt: daysAgo(100), avatarUrl: null },
{ id: 19, name: "Kiran Kumar", email: "kiran@demo.com", role: "user", status: "active", createdAt: daysAgo(80), avatarUrl: null },
{ id: 20, name: "Sneha Reddy", email: "sneha@demo.com", role: "admin", status: "active", createdAt: daysAgo(60), avatarUrl: null },
{ id: 21, name: "Rohit Mehta", email: "rohit@demo.com", role: "user", status: "active", createdAt: daysAgo(50), avatarUrl: null },
{ id: 22, name: "Pooja Patel", email: "pooja@demo.com", role: "user", status: "active", createdAt: daysAgo(40), avatarUrl: null },
{ id: 23, name: "Amit Das", email: "amit@demo.com", role: "manager", status: "active", createdAt: daysAgo(30), avatarUrl: null },
{ id: 24, name: "Deepika Iyer", email: "deepika@demo.com", role: "user", status: "inactive", createdAt: daysAgo(20), avatarUrl: null }
];

const products = [
  "Enterprise License", "Pro Plan", "Starter Pack", "Analytics Suite", "Cloud Storage",
  "API Access", "Premium Support", "Team Bundle", "Data Export Tool", "Custom Integration",
  "White Label", "Developer Tools",
];
const customers = [
  "Acme Corp", "TechStart Inc", "DataDrive LLC", "CloudSystems", "InnovateCo",
  "FutureWorks", "NextLevel Ltd", "BrightPath", "CoreTech", "FlowState",
  "Pinnacle Group", "Apex Solutions", "Vertex Analytics", "Quantum Dynamics", "NovaSoft",
];
const statuses: SaleStatus[] = ["completed", "completed", "completed", "pending", "refunded", "cancelled"];

export const MOCK_SALES: Sale[] = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  orderNumber: `ORD-${String(i + 1).padStart(4, "0")}`,
  customer: customers[i % customers.length],
  amount: Math.round((Math.random() * 4900 + 100) * 100) / 100,
  status: statuses[i % statuses.length],
  product: products[i % products.length],
  date: daysAgo(Math.floor(i * 7.3)),
}));

export const DASHBOARD_SUMMARY = {
  totalRevenue: 284750,
  revenueChange: 12.5,
  totalUsers: MOCK_USERS.length,
  usersChange: 8.2,
  totalOrders: MOCK_SALES.length,
  ordersChange: 5.1,
  conversionRate: 24.3,
  conversionChange: 3.2,
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const currentMonth = now.getMonth();

export const SALES_CHART_DATA = Array.from({ length: 12 }, (_, i) => {
  const monthIdx = (currentMonth - 11 + i + 12) % 12;
  const yr = String(now.getFullYear() - (i < currentMonth + 1 ? 0 : 1)).slice(2);
  return {
    month: `${months[monthIdx]} ${yr}`,
    revenue: Math.round(18000 + Math.random() * 30000),
    orders: Math.round(20 + Math.random() * 40),
  };
});

export const USERS_CHART_DATA = Array.from({ length: 12 }, (_, i) => {
  const monthIdx = (currentMonth - 11 + i + 12) % 12;
  const yr = String(now.getFullYear() - (i < currentMonth + 1 ? 0 : 1)).slice(2);
  const newU = Math.round(1 + Math.random() * 4);
  return {
    month: `${months[monthIdx]} ${yr}`,
    newUsers: newU,
    activeUsers: Math.round(6 + i * 0.5 + Math.random() * 2),
  };
});

export const RECENT_ACTIVITY: ActivityItem[] = [
  { id: 9, type: "sale", message: "New order ORD-0051 — AI Dashboard ($2,750.00)", timestamp: daysAgo(0.2), user: "TechNova" },
{ id: 10, type: "user", message: "New user registered: Arjun Reddy", timestamp: daysAgo(0.4), user: "Arjun Reddy" },
{ id: 11, type: "sale", message: "New order ORD-0052 — Data Insights Pro ($1,450.00)", timestamp: daysAgo(0.6), user: "Insight Corp" },
{ id: 12, type: "sale", message: "Order ORD-0046 refunded — Starter Plan ($199.00)", timestamp: daysAgo(1.0), user: "NextGen Labs" },
{ id: 13, type: "user", message: "New user registered: Neha Sharma", timestamp: daysAgo(1.3), user: "Neha Sharma" },
{ id: 14, type: "sale", message: "New order ORD-0053 — Enterprise Suite ($5,200.00)", timestamp: daysAgo(1.7), user: "Skyline Systems" },
{ id: 15, type: "sale", message: "Subscription upgraded — Pro to Enterprise ($999.00)", timestamp: daysAgo(2.0), user: "CloudMatrix" },
{ id: 16, type: "user", message: "New user registered: Rahul Verma", timestamp: daysAgo(2.3), user: "Rahul Verma" },
{ id: 17, type: "sale", message: "New order ORD-0054 — API Access Pack ($599.00)", timestamp: daysAgo(2.7), user: "DevCore" },
{ id: 18, type: "sale", message: "Payment failed — Pro Plan ($799.00)", timestamp: daysAgo(3.1), user: "DataForge" },
{ id: 19, type: "user", message: "New user registered: Priya Nair", timestamp: daysAgo(3.5), user: "Priya Nair" },
{ id: 20, type: "sale", message: "New order ORD-0055 — Analytics Basic ($299.00)", timestamp: daysAgo(4.0), user: "MetricHub" }
];

export const DEMO_CREDENTIALS = { email: "admin@demo.com", password: "password" };
