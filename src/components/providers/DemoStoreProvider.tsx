"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  DEMO_BUYER_PROFILE,
  DEMO_SELLER_CURRENT_ID,
  INITIAL_COMPLAINTS,
  INITIAL_IOT_DEVICES,
  INITIAL_IOT_TELEMETRY,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_QUOTATIONS,
  INITIAL_RFQS,
  INITIAL_SELLERS,
  INITIAL_SETTINGS,
} from "@/lib/data/demo-data";
import type {
  AllocationPlan,
  ComplaintItem,
  FulfillmentStatus,
  IoTDevice,
  IoTTelemetryPoint,
  NotificationItem,
  Order,
  PlatformSettings,
  Quotation,
  RFQ,
  SellerProfile,
  UserRole,
  VerificationStatus,
} from "@/types/domain";

const STORAGE_KEY = "sajibersama_demo_state_v1";

interface DemoState {
  activeRole: UserRole;
  activeSellerId: string;
  settings: PlatformSettings;
  sellers: SellerProfile[];
  rfqs: RFQ[];
  quotations: Quotation[];
  orders: Order[];
  iotDevices: IoTDevice[];
  iotTelemetry: IoTTelemetryPoint[];
  complaints: ComplaintItem[];
  notifications: NotificationItem[];
}

function getInitialState(): DemoState {
  return {
    activeRole: "BUYER",
    activeSellerId: DEMO_SELLER_CURRENT_ID,
    settings: INITIAL_SETTINGS,
    sellers: INITIAL_SELLERS,
    rfqs: INITIAL_RFQS,
    quotations: INITIAL_QUOTATIONS,
    orders: INITIAL_ORDERS,
    iotDevices: INITIAL_IOT_DEVICES,
    iotTelemetry: INITIAL_IOT_TELEMETRY,
    complaints: INITIAL_COMPLAINTS,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

interface DemoStoreContextValue extends DemoState {
  hydrated: boolean;
  setActiveRole: (role: UserRole) => void;
  createRFQ: (input: Omit<RFQ, "id" | "code" | "buyerId" | "buyerName" | "status" | "createdAt" | "isDemo">) => RFQ;
  submitQuotation: (input: {
    rfqId: string;
    offeredMenu: string;
    specifications: string;
    unitPrice: number;
    offeredQuantity: number;
    deliveryFee: number;
    estimatedDelivery: string;
    notes: string;
  }) => Quotation;
  createOrderFromPlan: (rfq: RFQ, plan: AllocationPlan) => Order;
  updateAllocationStatus: (orderId: string, allocationId: string, status: FulfillmentStatus, note?: string) => void;
  confirmDeliveryProof: (orderId: string, allocationId: string, note: string, receiverCode: string) => void;
  updateSellerVerification: (sellerId: string, status: VerificationStatus) => void;
  updateSellerCapacity: (sellerId: string, dailyCapacity: number) => void;
  updatePlatformSettings: (patch: Partial<PlatformSettings>) => void;
  addSimulatedTelemetry: (deviceId: string) => IoTTelemetryPoint | null;
  updateComplaintStatus: (complaintId: string, status: ComplaintItem["status"]) => void;
  markNotificationRead: (id: string) => void;
  resetDemoData: () => void;
}

const DemoStoreContext = createContext<DemoStoreContextValue | null>(null);

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(getInitialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<DemoState>;
          setState((prev) => ({ ...prev, ...parsed }));
        }
      } catch {
        // Ignore corrupt localStorage and use defaults
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const setActiveRole = useCallback((role: UserRole) => {
    setState((prev) => ({ ...prev, activeRole: role }));
  }, []);

  const createRFQ: DemoStoreContextValue["createRFQ"] = useCallback((input) => {
    const id = `rfq-demo-${Date.now()}`;
    const code = `RFQ-2027-${String(Math.floor(100 + Math.random() * 899))}`;
    const newRfq: RFQ = {
      ...input,
      id,
      code,
      buyerId: DEMO_BUYER_PROFILE.id,
      buyerName: DEMO_BUYER_PROFILE.organizationName,
      status: "OPEN",
      createdAt: new Date().toISOString(),
      isDemo: true,
    };
    setState((prev) => ({
      ...prev,
      rfqs: [newRfq, ...prev.rfqs],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          roleTarget: "SELLER",
          title: `RFQ Baru: ${code}`,
          body: `${newRfq.title} (${newRfq.quantity} paket, ${newRfq.city}).`,
          linkUrl: "/seller/requests",
          read: false,
          createdAt: new Date().toISOString(),
        },
        ...prev.notifications,
      ],
    }));
    return newRfq;
  }, []);

  const submitQuotation: DemoStoreContextValue["submitQuotation"] = useCallback((input) => {
    const id = `quote-${Date.now()}`;
    let createdQuote!: Quotation;
    setState((prev) => {
      const seller = prev.sellers.find((s) => s.id === prev.activeSellerId);
      createdQuote = {
        id,
        rfqId: input.rfqId,
        sellerId: prev.activeSellerId,
        offeredMenu: input.offeredMenu,
        specifications: input.specifications,
        unitPrice: input.unitPrice,
        offeredQuantity: input.offeredQuantity,
        deliveryFee: input.deliveryFee,
        estimatedDelivery: input.estimatedDelivery,
        validUntil: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
        notes: input.notes,
        compatiblePackaging: true,
        availableOnDate: true,
        status: "SUBMITTED",
        createdAt: new Date().toISOString(),
        isDemo: true,
      };
      return {
        ...prev,
        quotations: [createdQuote, ...prev.quotations],
        rfqs: prev.rfqs.map((r) =>
          r.id === input.rfqId && r.status === "OPEN"
            ? { ...r, status: "QUOTATIONS_RECEIVED" }
            : r
        ),
        notifications: [
          {
            id: `notif-${Date.now()}`,
            roleTarget: "BUYER",
            title: "Penawaran Baru Masuk",
            body: `${seller?.businessName ?? "UMKM"} mengirim penawaran Rp${input.unitPrice.toLocaleString("id-ID")}/paket.`,
            linkUrl: `/buyer/quotes/${input.rfqId}`,
            read: false,
            createdAt: new Date().toISOString(),
          },
          ...prev.notifications,
        ],
      };
    });
    return createdQuote;
  }, []);

  const createOrderFromPlan = useCallback((rfq: RFQ, plan: AllocationPlan): Order => {
    const now = new Date().toISOString();
    const orderId = `order-${Date.now()}`;
    const orderCode = `ORD-2027-${String(Math.floor(100 + Math.random() * 899))}`;
    const allocations = plan.items.map((item, idx) => ({
      id: `alloc-${Date.now()}-${idx}`,
      orderId,
      quotationId: item.quotationId,
      sellerId: item.sellerId,
      sellerName: item.sellerName,
      allocatedQuantity: item.allocatedQuantity,
      unitPrice: item.unitPrice,
      deliveryFee: item.deliveryFee,
      subtotal: item.subtotal,
      fulfillmentStatus: "CONFIRMED" as FulfillmentStatus,
      batchCode: `BATCH-${orderCode.slice(-3)}-${String.fromCharCode(65 + idx)}`,
    }));

    const order: Order = {
      id: orderId,
      code: orderCode,
      rfqId: rfq.id,
      rfqTitle: rfq.title,
      buyerId: rfq.buyerId,
      buyerName: rfq.buyerName,
      deliveryDate: rfq.deliveryDate,
      deliveryTimeWindow: rfq.deliveryTimeWindow,
      destinationAddress: rfq.destinationAddress,
      packagingStandard: rfq.packagingRequirements,
      dietaryNotes: rfq.dietaryNotes,
      allocationMode: plan.mode,
      strategyUsed: plan.strategy,
      totalQuantity: plan.allocatedQuantity,
      subtotal: plan.subtotal,
      deliveryTotal: plan.deliveryTotal,
      platformFeeRate: plan.platformFeeRate,
      platformFee: plan.platformFee,
      grandTotal: plan.grandTotal,
      paymentStatus: "SIMULATED_PENDING",
      orderStatus: "CONFIRMED",
      allocations,
      events: [
        {
          id: `ev-${Date.now()}`,
          orderId,
          actorName: rfq.buyerName,
          actorRole: "BUYER",
          eventType: "ORDER_CREATED",
          note: `Order ${plan.mode === "COLLECTIVE" ? "kolektif" : "tunggal"} disetujui buyer (${allocations
            .map((a) => `${a.sellerName}: ${a.allocatedQuantity} paket`)
            .join(", ")}). Biaya layanan ${plan.platformFeeRate}% (bukan pajak) tercatat transparan.`,
          createdAt: now,
        },
      ],
      createdAt: now,
      isDemo: true,
    };

    const awardedQuoteIds = new Set(plan.items.map((i) => i.quotationId));
    setState((prev) => ({
      ...prev,
      orders: [order, ...prev.orders],
      rfqs: prev.rfqs.map((r) => (r.id === rfq.id ? { ...r, status: "ORDER_CREATED" } : r)),
      quotations: prev.quotations.map((q) => {
        if (q.rfqId !== rfq.id) return q;
        return { ...q, status: awardedQuoteIds.has(q.id) ? "AWARDED" : "REJECTED" };
      }),
      notifications: [
        {
          id: `notif-${Date.now()}`,
          roleTarget: "SELLER",
          title: `Order Baru ${orderCode} Ditetapkan`,
          body: `Buyer menyetujui alokasi untuk "${rfq.title}". Cek detail batch Anda.`,
          linkUrl: "/seller/orders",
          read: false,
          createdAt: now,
        },
        ...prev.notifications,
      ],
    }));

    return order;
  }, []);

  const updateAllocationStatus = useCallback(
    (orderId: string, allocationId: string, status: FulfillmentStatus, note?: string) => {
      const now = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((order) => {
          if (order.id !== orderId) return order;
          const updatedAllocs = order.allocations.map((a) => {
            if (a.id !== allocationId) return a;
            return {
              ...a,
              fulfillmentStatus: status,
              packedAt: status === "READY_TO_SHIP" ? now : a.packedAt,
              dispatchedAt: status === "DISPATCHED" ? now : a.dispatchedAt,
            };
          });
          const target = updatedAllocs.find((a) => a.id === allocationId);
          const allDone = updatedAllocs.every((a) => a.fulfillmentStatus === "COMPLETED" || a.fulfillmentStatus === "DELIVERED");
          return {
            ...order,
            allocations: updatedAllocs,
            orderStatus: allDone ? "DELIVERED" : status,
            events: [
              {
                id: `ev-${Date.now()}`,
                orderId,
                actorName: target?.sellerName ?? "Seller (DEMO)",
                actorRole: "SELLER",
                eventType: `STATUS_${status}`,
                note: note ?? `${target?.sellerName ?? "Seller"} memperbarui status menjadi ${status}.`,
                createdAt: now,
              },
              ...order.events,
            ],
          };
        }),
      }));
    },
    []
  );

  const confirmDeliveryProof = useCallback(
    (orderId: string, allocationId: string, note: string, receiverCode: string) => {
      const now = new Date().toISOString();
      const masked = receiverCode.length >= 2 ? `••••${receiverCode.slice(-2)}` : "••••";
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((order) => {
          if (order.id !== orderId) return order;
          const updatedAllocs = order.allocations.map((a) => {
            if (a.id !== allocationId) return a;
            return {
              ...a,
              fulfillmentStatus: "COMPLETED" as FulfillmentStatus,
              deliveryProof: {
                note,
                receiverCodeMasked: masked,
                deliveredAt: now,
                confirmedBy: DEMO_BUYER_PROFILE.fullName,
              },
            };
          });
          const allCompleted = updatedAllocs.every((a) => a.fulfillmentStatus === "COMPLETED");
          return {
            ...order,
            allocations: updatedAllocs,
            orderStatus: allCompleted ? "COMPLETED" : order.orderStatus,
            paymentStatus: allCompleted ? "SIMULATED_PAID" : order.paymentStatus,
            events: [
              {
                id: `ev-${Date.now()}`,
                orderId,
                actorName: DEMO_BUYER_PROFILE.fullName,
                actorRole: "BUYER",
                eventType: "DELIVERY_CONFIRMED",
                note: `Bukti serah terima dikonfirmasi (kode ${masked}): ${note}`,
                createdAt: now,
              },
              ...order.events,
            ],
          };
        }),
      }));
    },
    []
  );

  const updateSellerVerification = useCallback((sellerId: string, status: VerificationStatus) => {
    setState((prev) => ({
      ...prev,
      sellers: prev.sellers.map((s) =>
        s.id === sellerId
          ? {
              ...s,
              verificationStatus: status,
              verifiedDocuments:
                status === "VERIFIED"
                  ? s.verifiedDocuments.length > 0
                    ? s.verifiedDocuments
                    : ["Identitas Usaha (Diverifikasi DEMO)"]
                  : s.verifiedDocuments,
            }
          : s
      ),
    }));
  }, []);

  const updateSellerCapacity = useCallback((sellerId: string, dailyCapacity: number) => {
    setState((prev) => ({
      ...prev,
      sellers: prev.sellers.map((s) =>
        s.id === sellerId ? { ...s, dailyCapacity: Math.max(10, Math.round(dailyCapacity)) } : s
      ),
    }));
  }, []);

  const updatePlatformSettings = useCallback((patch: Partial<PlatformSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const addSimulatedTelemetry = useCallback((deviceId: string) => {
    let created: IoTTelemetryPoint | null = null;
    setState((prev) => {
      const device = prev.iotDevices.find((d) => d.id === deviceId);
      if (!device) return prev;
      const last = prev.iotTelemetry.filter((t) => t.deviceId === deviceId).slice(-1)[0];
      const base = last ? last.temperatureC : 31.5;
      const delta = (Math.random() - 0.45) * 3.2;
      const nextTemp = Number(Math.min(48, Math.max(18, base + delta)).toFixed(1));
      const now = new Date().toISOString();
      created = {
        id: `tel-${Date.now()}`,
        deviceId: device.id,
        deviceCode: device.deviceCode,
        containerCode: device.containerCode,
        temperatureC: nextTemp,
        recordedAt: now,
        source: "SIMULATED",
      };
      return {
        ...prev,
        iotDevices: prev.iotDevices.map((d) =>
          d.id === deviceId ? { ...d, lastSeenAt: now, status: "ONLINE" } : d
        ),
        iotTelemetry: [...prev.iotTelemetry, created],
      };
    });
    return created;
  }, []);

  const updateComplaintStatus = useCallback((complaintId: string, status: ComplaintItem["status"]) => {
    setState((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) => (c.id === complaintId ? { ...c, status } : c)),
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = getInitialState();
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return (
    <DemoStoreContext.Provider
      value={{
        ...state,
        hydrated,
        setActiveRole,
        createRFQ,
        submitQuotation,
        createOrderFromPlan,
        updateAllocationStatus,
        confirmDeliveryProof,
        updateSellerVerification,
        updateSellerCapacity,
        updatePlatformSettings,
        addSimulatedTelemetry,
        updateComplaintStatus,
        markNotificationRead,
        resetDemoData,
      }}
    >
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore() {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) {
    throw new Error("useDemoStore must be used inside DemoStoreProvider");
  }
  return ctx;
}
