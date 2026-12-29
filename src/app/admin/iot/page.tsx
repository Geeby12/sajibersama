"use client";

import React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, AlertTriangle, PlusCircle } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import {
  Badge,
  Button,
  Card,
  DemoBadge,
  PageHeader,
  StatusBadge,
} from "@/components/ui/primitives";
import { useDemoStore } from "@/components/providers/DemoStoreProvider";
import { formatDateTimeID } from "@/lib/format";

export default function AdminIoTPage() {
  const { iotDevices, iotTelemetry, settings, addSimulatedTelemetry } = useDemoStore();

  const primaryDevice = iotDevices[0];
  const chartData = iotTelemetry
    .filter((t) => t.deviceId === primaryDevice?.id)
    .map((t) => ({
      time: new Date(t.recordedAt).toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jakarta",
      }),
      temp: t.temperatureC,
      source: t.source,
    }));

  const latest = iotTelemetry
    .filter((t) => t.deviceId === primaryDevice?.id)
    .slice(-1)[0];
  const outOfRange =
    latest &&
    (latest.temperatureC < settings.iotWarningMinC ||
      latest.temperatureC > settings.iotWarningMaxC);

  return (
    <AppShell role="ADMIN">
      <PageHeader
        title="IoT Temperature Monitoring"
        badge={<DemoBadge label="SIMULATED DATA" />}
        description="Log suhu lingkungan wadah pengiriman. Siap menerima HTTPS POST terautentikasi dari perangkat ESP32 di Milestone 6."
        actions={
          primaryDevice ? (
            <Button onClick={() => addSimulatedTelemetry(primaryDevice.id)}>
              <PlusCircle className="h-4 w-4" />
              Tambah Pembacaan Simulasi
            </Button>
          ) : null
        }
      />

      <div className="flex items-start gap-2.5 rounded-xl border border-gold-400/50 bg-gold-50 px-4 py-3 text-xs text-gold-700">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
        <p>
          <strong>Disclaimer Penting:</strong> {settings.iotSopNote}
        </p>
      </div>

      {/* Devices */}
      <div className="grid gap-4 md:grid-cols-2">
        {iotDevices.map((dev) => {
          const last = iotTelemetry.filter((t) => t.deviceId === dev.id).slice(-1)[0];
          return (
            <Card key={dev.id} className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-bold text-emerald-900">
                      {dev.deviceCode}
                    </span>
                    <StatusBadge status={dev.status} />
                    <Badge variant={dev.isSimulated ? "demo" : "emerald"}>
                      {dev.isSimulated ? "SIMULATED" : "REAL DEVICE"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-foreground-muted">
                    Wadah: {dev.containerCode} · Order: {dev.linkedOrderCode ?? "-"} · Batch:{" "}
                    {dev.linkedBatchCode ?? "-"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-2xl font-extrabold text-foreground tabular-nums">
                    {last ? `${last.temperatureC.toFixed(1)}°C` : "—"}
                  </p>
                  <p className="text-[10px] text-foreground-muted">Suhu lingkungan wadah</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-2.5 text-[11px] text-foreground-muted">
                <span>Terakhir terlihat: {formatDateTimeID(dev.lastSeenAt)}</span>
                <button
                  type="button"
                  onClick={() => addSimulatedTelemetry(dev.id)}
                  className="font-semibold text-emerald-900 hover:underline cursor-pointer"
                >
                  + Simulasi titik data
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Temperature Chart */}
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Activity className="h-4 w-4 text-emerald-900" />
              Riwayat Suhu Wadah — {primaryDevice?.deviceCode}
            </h2>
            <p className="text-xs text-foreground-muted">
              Rentang peringatan konfigurasi admin: {settings.iotWarningMinC}°C –{" "}
              {settings.iotWarningMaxC}°C (dapat diubah di Pengaturan Biaya/Sistem)
            </p>
          </div>
          {outOfRange ? (
            <Badge variant="danger">Di luar rentang contoh!</Badge>
          ) : (
            <Badge variant="emerald">Dalam rentang contoh</Badge>
          )}
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5DEC9" />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: "#5B6761" }} />
              <YAxis domain={[15, 50]} unit="°C" tick={{ fontSize: 11, fill: "#5B6761" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E5DEC9",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              />
              <ReferenceLine
                y={settings.iotWarningMaxC}
                stroke="#B45309"
                strokeDasharray="4 4"
                label={{ value: `Max ${settings.iotWarningMaxC}°C`, position: "insideTopRight", fontSize: 10, fill: "#B45309" }}
              />
              <Line
                type="monotone"
                dataKey="temp"
                name="Suhu Lingkungan (°C)"
                stroke="#0F4C3A"
                strokeWidth={2.5}
                dot={{ r: 4, fill: "#C89B3C" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </AppShell>
  );
}
