export type MessageDirection = "inbound" | "outbound";
export type AppointmentStatus =
  | "scheduled"
  | "confirmed"
  | "cancelled"
  | "completed";
export type QuoteStatus = "draft" | "sent" | "accepted" | "rejected";

export type WhatsAppMessage = {
  id: string;
  owner_id: string | null;
  direction: MessageDirection;
  phone: string;
  contact_name: string | null;
  body: string;
  external_id: string | null;
  provider: string;
  metadata: Record<string, unknown>;
  created_at: string;
};

export type Appointment = {
  id: string;
  owner_id: string;
  title: string;
  description: string | null;
  client_name: string;
  client_email: string | null;
  client_phone: string | null;
  starts_at: string;
  ends_at: string;
  status: AppointmentStatus;
  google_event_id: string | null;
  created_at: string;
};

export type QuoteAddon = {
  id: string;
  label: string;
  price: number;
};

export type Quote = {
  id: string;
  owner_id: string;
  client_name: string;
  client_email: string | null;
  service_type: string;
  package_tier: string;
  hours: number;
  hourly_rate: number;
  addons: QuoteAddon[];
  subtotal: number;
  tax_rate: number;
  tax_amount: number;
  total: number;
  notes: string | null;
  status: QuoteStatus;
  created_at: string;
};
