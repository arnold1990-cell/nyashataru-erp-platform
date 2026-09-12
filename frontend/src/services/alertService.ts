import { alerts as seedAlerts } from "./mockStore";
import type { AlertItem } from "../types/report";

let alerts = [...seedAlerts];

export const alertService = {
  listAlerts: async (): Promise<AlertItem[]> => alerts,
  markRead: async (id: string) => {
    alerts = alerts.map((alert) => alert.id === id ? { ...alert, read: true } : alert);
  },
  dismiss: async (id: string) => {
    alerts = alerts.filter((alert) => alert.id !== id);
  },
};
