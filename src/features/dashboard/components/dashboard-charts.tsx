"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";

import type { DashboardStats } from "@/features/dashboard/actions/stats";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const currency = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

const messagesConfig = {
  inbound: { label: "Recibidos", color: "var(--chart-1)" },
  outbound: { label: "Enviados", color: "var(--chart-2)" },
} satisfies ChartConfig;

const quotesConfig = {
  total: { label: "Total", color: "var(--chart-3)" },
} satisfies ChartConfig;

export function DashboardStatsCards({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Mensajes WhatsApp</CardDescription>
          <CardTitle className="text-3xl">{stats.messagesCount}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Citas</CardDescription>
          <CardTitle className="text-3xl">{stats.appointmentsCount}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Cotizaciones</CardDescription>
          <CardTitle className="text-3xl">{stats.quotesCount}</CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>Pipeline cotizado</CardDescription>
          <CardTitle className="text-3xl">
            {currency.format(stats.quotesTotal)}
          </CardTitle>
        </CardHeader>
      </Card>
    </div>
  );
}

export function DashboardCharts({ stats }: { stats: DashboardStats }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Mensajes (7 días)</CardTitle>
          <CardDescription>Inbound vs outbound</CardDescription>
        </CardHeader>
        <CardContent>
          {stats.messagesByDay.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Sin datos de WhatsApp todavía.
            </p>
          ) : (
            <ChartContainer config={messagesConfig} className="h-64 w-full">
              <LineChart data={stats.messagesByDay}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} width={28} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  type="monotone"
                  dataKey="inbound"
                  stroke="var(--color-inbound)"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="outbound"
                  stroke="var(--color-outbound)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cotizaciones por servicio</CardTitle>
          <CardDescription>Total acumulado</CardDescription>
        </CardHeader>
        <CardContent>
          {stats.quotesByService.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Sin cotizaciones todavía.
            </p>
          ) : (
            <ChartContainer config={quotesConfig} className="h-64 w-full">
              <BarChart data={stats.quotesByService}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="service" tickLine={false} axisLine={false} />
                <YAxis width={48} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="total"
                  fill="var(--color-total)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
