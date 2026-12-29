export type UserRole = "BUYER" | "SELLER" | "ADMIN";

export type VerificationStatus =
  | "UNVERIFIED"
  | "PENDING"
  | "VERIFIED"
  | "REJECTED"
  | "SUSPENDED";

export type RFQStatus =
  | "DRAFT"
  | "OPEN"
  | "QUOTATIONS_RECEIVED"
  | "UNDER_REVIEW"
  | "AWARDED"
  | "ORDER_CREATED"
  | "CANCELLED"
  | "EXPIRED";

export type QuotationStatus =
  | "SUBMITTED"
  | "SHORTLISTED"
  | "AWARDED"
  | "REJECTED"
  | "WITHDRAWN";

export type AllocationMode = "SINGLE" | "COLLECTIVE";

export type RecommendationStrategy = "OPTIMAL_PRICE" | "INCLUSIVE_FAIRNESS";

export type FulfillmentStatus =
  | "CONFIRMED"
  | "PRODUCTION"
  | "READY_TO_SHIP"
  | "DISPATCHED"
  | "DELIVERED"
  | "COMPLETED";

export type PaymentStatus =
  | "SIMULATED_PENDING"
  | "MANUAL_PROOF_UPLOADED"
  | "SIMULATED_PAID";

export type TelemetrySource = "SIMULATED" | "REAL";

export interface SellerProfile {
  id: string;
  businessName: string;
  ownerName: string;
  businessType: "Mikro" | "Kecil" | "Rumahan";
  description: string;
  city: string;
  district: string;
  serviceRadiusKm: number;
  serviceAreas: string[];
  categories: string[];
  dailyCapacity: number;
  monthlyOrdersCount: number;
  completedOrdersCount: number;
  verificationStatus: VerificationStatus;
  verifiedDocuments: string[];
  averageRating: number;
  onTimeRate: number;
  indicativePriceRange: string;
  isDemo: true;
}

export interface RFQ {
  id: string;
  code: string;
  buyerId: string;
  buyerName: string;
  title: string;
  eventType: "iftar" | "sahur" | "seminar" | "office_meeting" | "community";
  foodCategory: "meal_box" | "snack_box" | "catering" | "takjil";
  description: string;
  menuRequirements: string;
  menuKeywords: string[];
  quantity: number;
  maxBudgetPerUnit: number;
  deliveryDate: string;
  deliveryTimeWindow: string;
  destinationAddress: string;
  city: string;
  district: string;
  packagingRequirements: string;
  dietaryNotes: string;
  documentRequirements: string;
  status: RFQStatus;
  createdAt: string;
  isDemo: true;
}

export interface Quotation {
  id: string;
  rfqId: string;
  sellerId: string;
  offeredMenu: string;
  specifications: string;
  unitPrice: number;
  offeredQuantity: number;
  deliveryFee: number;
  estimatedDelivery: string;
  validUntil: string;
  notes: string;
  compatiblePackaging: boolean;
  availableOnDate: boolean;
  status: QuotationStatus;
  createdAt: string;
  isDemo: true;
}

export interface OrderAllocation {
  id: string;
  orderId: string;
  quotationId: string;
  sellerId: string;
  sellerName: string;
  allocatedQuantity: number;
  unitPrice: number;
  deliveryFee: number;
  subtotal: number;
  fulfillmentStatus: FulfillmentStatus;
  batchCode: string;
  packedAt?: string;
  dispatchedAt?: string;
  deliveryProof?: {
    note: string;
    receiverCodeMasked: string;
    deliveredAt: string;
    confirmedBy?: string;
  };
}

export interface OrderEvent {
  id: string;
  orderId: string;
  actorName: string;
  actorRole: UserRole;
  eventType: string;
  note: string;
  createdAt: string;
}

export interface Order {
  id: string;
  code: string;
  rfqId: string;
  rfqTitle: string;
  buyerId: string;
  buyerName: string;
  deliveryDate: string;
  deliveryTimeWindow: string;
  destinationAddress: string;
  packagingStandard: string;
  dietaryNotes: string;
  allocationMode: AllocationMode;
  strategyUsed: RecommendationStrategy;
  totalQuantity: number;
  subtotal: number;
  deliveryTotal: number;
  platformFeeRate: number;
  platformFee: number;
  grandTotal: number;
  paymentStatus: PaymentStatus;
  orderStatus: FulfillmentStatus;
  allocations: OrderAllocation[];
  events: OrderEvent[];
  createdAt: string;
  isDemo: true;
}

export interface IoTDevice {
  id: string;
  deviceCode: string;
  containerCode: string;
  linkedOrderCode?: string;
  linkedBatchCode?: string;
  status: "ONLINE" | "OFFLINE";
  lastSeenAt: string;
  isSimulated: boolean;
}

export interface IoTTelemetryPoint {
  id: string;
  deviceId: string;
  deviceCode: string;
  containerCode: string;
  temperatureC: number;
  recordedAt: string;
  source: TelemetrySource;
}

export interface ComplaintItem {
  id: string;
  orderCode: string;
  reporterName: string;
  category: string;
  description: string;
  status: "OPEN" | "IN_REVIEW" | "RESOLVED";
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  roleTarget: UserRole | "ALL";
  title: string;
  body: string;
  linkUrl: string;
  read: boolean;
  createdAt: string;
}

export interface PlatformSettings {
  platformFeePercent: number;
  maxRecommendedSellers: number;
  iotWarningMinC: number;
  iotWarningMaxC: number;
  iotSopNote: string;
}

export interface MatchingResult {
  quotation: Quotation;
  seller: SellerProfile;
  eligible: boolean;
  ineligibilityReasons: string[];
  score: number;
  scoreBreakdown: {
    menuFit: number;
    priceFit: number;
    locationFit: number;
    reliability: number;
    fairnessBoost: number;
  };
  reasons: string[];
}

export interface AllocationItemPlan {
  quotationId: string;
  sellerId: string;
  sellerName: string;
  businessType: SellerProfile["businessType"];
  offeredMenu: string;
  allocatedQuantity: number;
  offeredCapacity: number;
  unitPrice: number;
  deliveryFee: number;
  subtotal: number;
  score: number;
  reasons: string[];
}

export interface AllocationPlan {
  mode: AllocationMode;
  strategy: RecommendationStrategy;
  feasible: boolean;
  requestedQuantity: number;
  allocatedQuantity: number;
  shortfallQuantity: number;
  withinBudget: boolean;
  maxBudgetTotal: number;
  items: AllocationItemPlan[];
  subtotal: number;
  deliveryTotal: number;
  platformFeeRate: number;
  platformFee: number;
  grandTotal: number;
  explanation: string[];
}
