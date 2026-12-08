"use server";

import { createClient } from "@/lib/supabase/server";

export type DashboardStats = {
  messagesCount: number;
  appointmentsCount: number;
  quotesCount: number;
  quotesTotal: number;
  messagesByDay: { date: string; inbound: number; outbound: number }[];
  quotesByService: { service: string; total: number }[];
};

function emptyStats(): DashboardStats {
  return {
    messagesCount: 0,
    appointmentsCount: 0,
    quotesCount: 0,
    quotesTotal: 0,
    messagesByDay: [],
    quotesByService: [],
  };
}

export async function getDashboardStats(): Promise<DashboardStats> {
  try {
    const supabase = await createClient();

    const [messagesRes, appointmentsRes, quotesRes] = await Promise.all([
      supabase
        .from("whatsapp_messages")
        .select("id, direction, created_at")
        .order("created_at", { ascending: false })
        .limit(200),
      supabase.from("appointments").select("id", { count: "exact", head: true }),
      supabase
        .from("quotes")
        .select("id, service_type, total, created_at")
        .order("created_at", { ascending: false })
        .limit(100),
    ]);

    const messages = messagesRes.data ?? [];
    const quotes = quotesRes.data ?? [];

    const dayMap = new Map<string, { inbound: number; outbound: number }>();
    for (const message of messages) {
      const date = message.created_at.slice(0, 10);
      const current = dayMap.get(date) ?? { inbound: 0, outbound: 0 };
      if (message.direction === "inbound") current.inbound += 1;
      else current.outbound += 1;
      dayMap.set(date, current);
    }

    const serviceMap = new Map<string, number>();
    let quotesTotal = 0;
    for (const quote of quotes) {
      quotesTotal += Number(quote.total ?? 0);
      serviceMap.set(
        quote.service_type,
        (serviceMap.get(quote.service_type) ?? 0) + Number(quote.total ?? 0),
      );
    }

    return {
      messagesCount: messages.length,
      appointmentsCount: appointmentsRes.count ?? 0,
      quotesCount: quotes.length,
      quotesTotal,
      messagesByDay: Array.from(dayMap.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .slice(-7)
        .map(([date, values]) => ({ date, ...values })),
      quotesByService: Array.from(serviceMap.entries()).map(
        ([service, total]) => ({ service, total }),
      ),
    };
  } catch {
    return emptyStats();
  }
}
