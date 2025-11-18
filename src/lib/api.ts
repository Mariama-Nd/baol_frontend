import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  timeout: 15000,
});

export type OrderPayload = {
  kind: "water" | "juice";
  customer: { firstName: string; lastName: string; phone: string };
  mode: "self" | "third";
  address?: string;
  thirdAddress?: string;
  quantities: { liters10: number; liters20: number; sachets400: number; totalLiters: number };
  comments?: string;
  rating?: number;
  geo?: { lat: number; lng: number; gmaps: string };
  createdAt: string;
};

export async function createOrder(p: OrderPayload) {
  return api.post("/orders", p);
}
