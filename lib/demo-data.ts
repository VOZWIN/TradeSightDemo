// =====================================================================
// TradeSight Demo Data
// All hard-coded values for the client pitch flow.
// =====================================================================

export const CONTRACTOR = {
  name: "Mike T.",
  business: "Mike's Electric",
  esa: "ESA #7000219",
  city: "Toronto, ON",
  initial: "M",
};

export const SITE = {
  street: "142 Oak Street",
  city: "Toronto",
  province: "ON",
  postal: "M5V 2H1",
  lat: "43.6532° N",
  lng: "79.3832° W",
};

export const CLIENT = {
  name: "Jay Patel",
  email: "jay.patel@mail.com",
};

export const QUOTE = {
  id: "Q-2856",
  job: "Bathroom Reno",
  date: "2026-05-07",
  subtotal: 3406,
  hstRate: 0.13,
  hst: 442.78,
  total: 3851,
  itemsDetected: 11,
  rooms: 3,
  avgConfidence: 96,
  autoLines: 2,
  timeSavedHours: 2.5,
};

// Code stack — three regulatory tiers
export const CODE_STACK = {
  federal: {
    name: "FEDERAL",
    icon: "🏛",
    codes: ["CEC-2021", "NBC 2020"],
    rules: 8,
  },
  provincial: {
    name: "PROVINCIAL",
    icon: "🏠",
    codes: ["OBC 2024"],
    rules: 11,
  },
  municipal: {
    name: "MUNICIPAL",
    icon: "📍",
    codes: ["Toronto", "Heritage Zone"],
    rules: 5,
  },
};

// Recent jobs on dashboard
export const RECENT_JOBS: Array<{
  id: string;
  addr: string;
  city: string;
  trade: string;
  icon: string;
  status: "won" | "sent" | "draft";
  statusLabel: string;
  amount: number;
}> = [
  {
    id: "Q-2855",
    addr: "78 Queen St E",
    city: "Toronto, ON",
    trade: "electrical",
    icon: "⚡",
    status: "won",
    statusLabel: "Won",
    amount: 4280,
  },
  {
    id: "Q-2854",
    addr: "311 Bloor St W",
    city: "Toronto, ON",
    trade: "electrical",
    icon: "⚡",
    status: "sent",
    statusLabel: "Sent · 2d",
    amount: 7140,
  },
  {
    id: "Q-2853",
    addr: "92 Roncesvalles",
    city: "Toronto, ON",
    trade: "electrical",
    icon: "⚡",
    status: "draft",
    statusLabel: "Draft",
    amount: 1840,
  },
];

// Detected items from CV scan
export interface DetectedItem {
  name: string;
  qty: number;
  confidence: number; // 0..1
  note?: string;
  auto?: boolean; // auto-inserted (geo-required)
  citation?: string;
}

export const DETECTED_ITEMS: DetectedItem[] = [
  { name: "Duplex outlet (15A)", qty: 8, confidence: 0.94 },
  { name: "Light switch — single pole", qty: 2, confidence: 0.96 },
  { name: "Light switch — 3-way", qty: 1, confidence: 0.92 },
  { name: "Recessed ceiling fixture", qty: 2, confidence: 0.97 },
  { name: "Wall sconce (vanity)", qty: 1, confidence: 0.91 },
  {
    name: "Panel box (200A service)",
    qty: 1,
    confidence: 0.99,
    note: "AFCI required",
    citation: "CEC 26-724",
  },
];

export const AUTO_INSERTED: DetectedItem[] = [
  {
    name: "AFCI breaker pack (4×)",
    qty: 1,
    confidence: 1,
    auto: true,
    citation: "CEC 26-724",
  },
  {
    name: "ESA inspection",
    qty: 1,
    confidence: 1,
    auto: true,
    citation: "OBC compliance",
  },
];

// Line items on quote
export interface LineItem {
  qty: number;
  name: string;
  unit: number;
  total: number;
  flag?: "geo" | "auto" | null;
  citation?: string;
}

export const LINE_ITEMS: LineItem[] = [
  { qty: 8, name: "Duplex outlet (15A)", unit: 28, total: 224 },
  { qty: 3, name: "Light switch (1P + 3W)", unit: 32, total: 96 },
  { qty: 2, name: "Recessed ceiling fixture", unit: 145, total: 290 },
  { qty: 1, name: "Vanity sconce", unit: 220, total: 220 },
  {
    qty: 1,
    name: "Panel box (200A service)",
    unit: 980,
    total: 980,
    flag: "geo",
    citation: "CEC 26-724",
  },
  {
    qty: 1,
    name: "AFCI breaker pack (4×)",
    unit: 220,
    total: 220,
    flag: "auto",
    citation: "AUTO · CEC",
  },
  {
    qty: 1,
    name: "ESA inspection",
    unit: 180,
    total: 180,
    flag: "auto",
    citation: "AUTO · COMPLIANCE",
  },
  { qty: 14, name: "12/2 NMD90 cable (per m)", unit: 4.2, total: 58.8 },
  { qty: 8, name: "Labour — rough-in (hr)", unit: 95, total: 760 },
  { qty: 4, name: "Labour — finish (hr)", unit: 95, total: 380 },
];

// Aerial roof — for the roof analyser screen
export const ROOF_DATA = {
  totalSqFt: 2840,
  pitch: "6/12",
  planes: 4,
  dormers: 1,
  windKpa: 0.55,
  snowKpa: 1.2,
  fireClass: "CL.A",
  segments: [
    { id: "A", sqft: 720 },
    { id: "B", sqft: 720 },
    { id: "C", sqft: 720 },
    { id: "D", sqft: 680 },
  ],
};

// Dashboard stats
export const DASHBOARD_METRICS = {
  jobsThisWeek: 4,
  quotedThisMonth: 28700,
  wonThisMonth: 16400,
  winRate: 57,
};

// Compliance auto-inserted summary
export const AUTO_INSERTED_SUMMARY = [
  { code: "CEC 26-724", note: "AFCI breaker pack added — bathroom circuit" },
  { code: "ESA-OBC", note: "ESA inspection line item — service upgrade" },
  { code: "Heritage", note: "Permit fee added — 142 Oak in heritage zone" },
];

// Screen index for demo flow menu
export const SCREENS = [
  { num: "00", path: "/", name: "HOME", desc: "Dashboard with KPIs and recent jobs." },
  { num: "01", path: "/locate", name: "LOCATE", desc: "GPS resolves address, codes auto-load." },
  { num: "02", path: "/capture", name: "CAPTURE", desc: "Live CV scan with detection chips." },
  { num: "03", path: "/analyse", name: "ANALYSE", desc: "Detected items + auto-insertions." },
  { num: "04", path: "/quote", name: "QUOTE", desc: "Editable line items with code flags." },
  { num: "05", path: "/compliance", name: "COMPLIANCE", desc: "Three-tier code check, all passing." },
  { num: "06", path: "/roof", name: "ROOF", desc: "Aerial roof analyser, geo metrics." },
  { num: "07", path: "/pdf", name: "PDF", desc: "Client-facing branded quote document." },
  { num: "08", path: "/sent", name: "SENT", desc: "Confirmation with audit summary." },
] as const;

export type ScreenPath = (typeof SCREENS)[number]["path"];
