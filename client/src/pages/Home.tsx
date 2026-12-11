// (2026-07-13) Grounded human-crafted design with real brand logos and logo carousel, was AI-styled hero/badges
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Asterisk,
  Building2,
  Car,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Landmark,
  Mail,
  MapPin,
  Menu,
  MousePointer2,
  Navigation,
  PanelRightOpen,
  Pencil,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  Store,
  Users,
  X,
} from "lucide-react";

type Status = "occupied" | "available" | "reserved";
type Floor = "Ground Floor" | "Second Floor";
type MapFloorView = "All Floors" | Floor;
// (2026-07-13) Renamed Building A/B to official Building 1/2, was Building A/B
type Building = "Building 1" | "Building 2";

// (2026-07-13) Extended Lot model with unit span and utility flag, was fixed 1-slot lots
type Lot = {
  id: string;
  building: Building;
  floor: Floor;
  brand: string;
  category: string;
  area: number;
  units: number;
  status: Status;
  badge: string;
  tone: string;
  logo?: string;
  isUtility?: boolean;
};

type Filter =
  | "All Brands"
  | "Building 1"
  | "Building 2"
  | "Banking & Pawn"
  | "Convenience & Pharmacy"
  | "Retail & Wellness"
  | "Available Slots";

// (2026-07-13) Updated real tenant roster and exact 4-floor unit map, was mock 6-lot layout
const brandLogos: Record<string, string> = {
  "7-Eleven": "./images/logos/7-eleven.png",
  "Rose Pharmacy": "./images/logos/rose-pharmacy.webp",
  "MR.DIY": "./images/logos/mr-diy.png",
  LandBank: "./images/logos/landbank.svg",
  "Palawan Pawnshop": "./images/logos/palawan-pawnshop.png",
  "Sun Savings": "./images/logos/sun-savings.png",
  "Nuat Thai": "./images/logos/nuat-thai.png",
  AFPSLAI: "./images/logos/afpslai.png",
  "LCTC Foundation, Inc.": "./images/logos/lctc-foundation.png",
  "Robinsons Supermarket": "./images/logos/robinsons-supermarket.webp",
};

// (2026-07-13) Updated lot IDs to official BCC1/BCC2 codes, was A/B codes
const carouselBrands = [
  { name: "7-Eleven", logo: "./images/logos/7-eleven.png", lotId: "BCC1 GF-01" },
  { name: "Rose Pharmacy", logo: "./images/logos/rose-pharmacy.webp", lotId: "BCC1 GF-04" },
  { name: "MR.DIY", logo: "./images/logos/mr-diy.png", lotId: "BCC1 SF-01" },
  { name: "Robinsons Supermarket", logo: "./images/logos/robinsons-supermarket.webp", lotId: "BCC2 GF-01" },
  { name: "LandBank", logo: "./images/logos/landbank.svg", lotId: "BCC1 GF-09" },
  { name: "Palawan Pawnshop", logo: "./images/logos/palawan-pawnshop.png", lotId: "BCC1 GF-08" },
  { name: "Sun Savings", logo: "./images/logos/sun-savings.png", lotId: "BCC2 GF-06" },
  { name: "AFPSLAI", logo: "./images/logos/afpslai.png", lotId: "BCC1 SF-09" },
  { name: "Nuat Thai", logo: "./images/logos/nuat-thai.png", lotId: "BCC1 SF-10" },
  { name: "LCTC Foundation, Inc.", logo: "./images/logos/lctc-foundation.png", lotId: "BCC1 SF-11" },
];

// (2026-07-13) Set GF-03 to 1U, MR.DIY aligned over Rose, SF-06 replaces DermaSure, CR@Col 7
const seedLots: Lot[] = [
  // Building 1 — 2nd Floor (17 cols: MR.DIY 5U + SF-06 1U + CR@7 + 9U + CR@17)
  { id: "BCC1 SF-01", building: "Building 1", floor: "Second Floor", brand: "MR.DIY", category: "Home Improvement & Variety", area: 362, units: 5, status: "occupied", badge: "MR", tone: "yellow", logo: brandLogos["MR.DIY"] },
  { id: "BCC1 SF-06", building: "Building 1", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 72.4, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "CR-1-2F-1", building: "Building 1", floor: "Second Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
  { id: "BCC1 SF-08", building: "Building 1", floor: "Second Floor", brand: "BPO Company", category: "Corporate / BPO Office", area: 195, units: 5, status: "occupied", badge: "BPO", tone: "blue" },
  { id: "BCC1 SF-09", building: "Building 1", floor: "Second Floor", brand: "AFPSLAI", category: "Financial & Savings Association", area: 62, units: 1, status: "occupied", badge: "AF", tone: "teal", logo: brandLogos["AFPSLAI"] },
  { id: "BCC1 SF-10", building: "Building 1", floor: "Second Floor", brand: "Nuat Thai", category: "Foot & Body Massage Wellness", area: 56, units: 1, status: "occupied", badge: "NT", tone: "teal", logo: brandLogos["Nuat Thai"] },
  { id: "BCC1 SF-11", building: "Building 1", floor: "Second Floor", brand: "LCTC Foundation, Inc.", category: "Community & Education", area: 52, units: 1, status: "occupied", badge: "LC", tone: "blue", logo: brandLogos["LCTC Foundation, Inc."] },
  { id: "BCC1 SF-12", building: "Building 1", floor: "Second Floor", brand: "Available Unit", category: "Office / Wellness", area: 47.12, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "CR-1-2F-2", building: "Building 1", floor: "Second Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },

  // Building 1 — 1st Floor / Ground Floor (17 cols: 7-11 2U + GF-03 1U + Rose 2U + Optical 1U + CR@7 + 9U + CR@17)
  { id: "BCC1 GF-01", building: "Building 1", floor: "Ground Floor", brand: "7-Eleven", category: "Convenience Store", area: 138.68, units: 2, status: "occupied", badge: "7", tone: "red", logo: brandLogos["7-Eleven"] },
  { id: "BCC1 GF-03", building: "Building 1", floor: "Ground Floor", brand: "Available Unit", category: "Retail / F&B", area: 95.54, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC1 GF-04", building: "Building 1", floor: "Ground Floor", brand: "Rose Pharmacy", category: "Pharmacy & Health", area: 138.68, units: 2, status: "occupied", badge: "R", tone: "rose", logo: brandLogos["Rose Pharmacy"] },
  { id: "BCC1 GF-06", building: "Building 1", floor: "Ground Floor", brand: "Optical Clinic", category: "Eyewear & Eye Care Clinic", area: 69.34, units: 1, status: "occupied", badge: "OC", tone: "teal" },
  { id: "CR-1-1F-1", building: "Building 1", floor: "Ground Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
  { id: "BCC1 GF-07", building: "Building 1", floor: "Ground Floor", brand: "Available Unit", category: "Retail / Services", area: 69.34, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC1 GF-08", building: "Building 1", floor: "Ground Floor", brand: "Palawan Pawnshop", category: "Remittance, Pawn & Money Transfer", area: 69.34, units: 1, status: "occupied", badge: "P", tone: "yellow", logo: brandLogos["Palawan Pawnshop"] },
  { id: "BCC1 GF-08B", building: "Building 1", floor: "Ground Floor", brand: "Leased Space", category: "Reserved / Leased", area: 195, units: 3, status: "reserved", badge: "LS", tone: "blue" },
  { id: "BCC1 GF-09", building: "Building 1", floor: "Ground Floor", brand: "LandBank", category: "Banking & Financial Services", area: 208.02, units: 4, status: "occupied", badge: "LB", tone: "blue", logo: brandLogos["LandBank"] },
  { id: "CR-1-1F-2", building: "Building 1", floor: "Ground Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },

  // Building 2 — 1st Floor / Ground Floor (16 cols: Robinsons 4U + Blank 1U + Sun Savings 1U + CR@7 + 8U + CR@16)
  { id: "BCC2 GF-01", building: "Building 2", floor: "Ground Floor", brand: "Robinsons Supermarket", category: "Supermarket & Groceries", area: 255.6, units: 4, status: "occupied", badge: "RS", tone: "red", logo: brandLogos["Robinsons Supermarket"] },
  { id: "BCC2 GF-05", building: "Building 2", floor: "Ground Floor", brand: "Leased Space", category: "Reserved / Leased", area: 63.9, units: 1, status: "reserved", badge: "LS", tone: "blue" },
  { id: "BCC2 GF-06", building: "Building 2", floor: "Ground Floor", brand: "Sun Savings", category: "Bank & Consumer Finance", area: 63.9, units: 1, status: "occupied", badge: "SUN", tone: "sun", logo: brandLogos["Sun Savings"] },
  { id: "CR-2-1F-1", building: "Building 2", floor: "Ground Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
  { id: "BCC2 GF-08", building: "Building 2", floor: "Ground Floor", brand: "Leased Space", category: "Reserved / Leased", area: 58.27, units: 1, status: "reserved", badge: "LS", tone: "blue" },
  { id: "BCC2 GF-09", building: "Building 2", floor: "Ground Floor", brand: "Available Unit", category: "Retail / Dining", area: 54.41, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 GF-10", building: "Building 2", floor: "Ground Floor", brand: "Leased Space", category: "Reserved / Leased", area: 247.09, units: 6, status: "reserved", badge: "LS", tone: "blue" },
  { id: "CR-2-1F-2", building: "Building 2", floor: "Ground Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },

  // Building 2 — 2nd Floor (16 cols: 6U + CR@7 + 8U + CR@16 under LandBank end)
  { id: "BCC2 SF-01", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Wellness", area: 63.9, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-02", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Wellness", area: 63.9, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-03", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Wellness", area: 63.9, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-04", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Wellness", area: 63.9, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-06", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 63.9, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-07", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 61.97, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "CR-2-2F-1", building: "Building 2", floor: "Second Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
  { id: "BCC2 SF-08", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 58.27, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-09", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 54.41, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-10", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 50.63, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-11", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 46.83, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-12", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 43.0, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-13", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 39.3, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-14", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 35.53, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC2 SF-15", building: "Building 2", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 31.8, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "CR-2-2F-2", building: "Building 2", floor: "Second Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
];

const presetBrands = [
  "7-Eleven",
  "Rose Pharmacy",
  "MR.DIY",
  "DermaSure",
  "BPO Company",
  "Robinsons Supermarket",
  "Palawan Pawnshop",
  "Nuat Thai",
  "Sun Savings",
  "LandBank",
  "AFPSLAI",
  "LCTC Foundation, Inc.",
  "Available",
  "Reserved",
];

const brandDetails: Record<string, { category: string; area: number; badge: string; tone: string; logo?: string }> = {
  "7-Eleven": { category: "Convenience Store", area: 130, badge: "7", tone: "red", logo: brandLogos["7-Eleven"] },
  "Rose Pharmacy": { category: "Pharmacy & Health", area: 65, badge: "R", tone: "rose", logo: brandLogos["Rose Pharmacy"] },
  "Palawan Pawnshop": { category: "Remittance, Pawn & Money Transfer", area: 65, badge: "P", tone: "yellow", logo: brandLogos["Palawan Pawnshop"] },
  "Nuat Thai": { category: "Foot & Body Massage Wellness", area: 72, badge: "NT", tone: "teal", logo: brandLogos["Nuat Thai"] },
  "Sun Savings": { category: "Bank & Consumer Finance", area: 65, badge: "SUN", tone: "sun", logo: brandLogos["Sun Savings"] },
  "MR.DIY": { category: "Home Improvement & Variety", area: 210, badge: "MR", tone: "yellow", logo: brandLogos["MR.DIY"] },
  LandBank: { category: "Banking & Financial Services", area: 195, badge: "LB", tone: "blue", logo: brandLogos["LandBank"] },
  AFPSLAI: { category: "Financial & Savings Association", area: 68, badge: "AF", tone: "teal", logo: brandLogos["AFPSLAI"] },
  "LCTC Foundation, Inc.": { category: "Community & Education", area: 68, badge: "LC", tone: "blue", logo: brandLogos["LCTC Foundation, Inc."] },
  "Robinsons Supermarket": { category: "Supermarket & Groceries", area: 210, badge: "RS", tone: "red", logo: brandLogos["Robinsons Supermarket"] },
  DermaSure: { category: "Dermatology & Skin Clinic", area: 65, badge: "DS", tone: "teal" },
  "Optical Clinic": { category: "Eyewear & Eye Care Clinic", area: 65, badge: "OC", tone: "teal" },
  "BPO Company": { category: "Corporate / BPO Office", area: 195, badge: "BPO", tone: "blue" },
};

// (2026-07-13) Added Google branch hours, descriptions & photos for store modal
type BranchProfile = {
  hours: string;
  days: string;
  description: string;
  photo: string;
  mapsQuery: string;
};

const branchProfiles: Record<string, BranchProfile> = {
  "7-Eleven": {
    hours: "Open 24 Hours",
    days: "Monday – Sunday",
    description: "24/7 convenience store at the Building 1 highway corner offering fresh snacks, beverages, bills payment, and everyday essentials.",
    photo: "./images/centrum-corner-7eleven.jpg",
    mapsQuery: "7-Eleven Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Rose Pharmacy": {
    hours: "8:00 AM – 8:00 PM",
    days: "Monday – Sunday",
    description: "Trusted Philippine drugstore at Building 1 Ground Floor offering prescription medicines, OTC healthcare, and personal care items.",
    photo: "./images/centrum-night.jpg",
    mapsQuery: "Rose Pharmacy Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "MR.DIY": {
    hours: "9:00 AM – 7:00 PM",
    days: "Monday – Sunday",
    description: "Five-unit home improvement and variety anchor on Building 1 2nd Floor carrying hardware, household goods, stationery, and everyday finds.",
    photo: "./images/centrum-night.jpg",
    mapsQuery: "MR.DIY Bogo City Centrum Taytayan Bogo City Cebu",
  },
  LandBank: {
    hours: "8:30 AM – 4:00 PM (ATM 24/7)",
    days: "Monday – Friday",
    description: "Full-service Land Bank of the Philippines branch at Building 1 Ground Floor providing deposits, remittances, loans, and 24/7 ATM access.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "LandBank Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Palawan Pawnshop": {
    hours: "8:00 AM – 5:30 PM",
    days: "Monday – Sunday",
    description: "Palawan Pawnshop & Palawan Express Pera Padala branch offering fast domestic remittances, pawning, bills payment, and e-loading.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Palawan Pawnshop Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Robinsons Supermarket": {
    hours: "8:00 AM – 8:00 PM",
    days: "Monday – Sunday",
    description: "Four-unit anchor grocery destination on Building 2 Ground Floor offering fresh produce, pantry staples, and household supplies.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Sun Savings": {
    hours: "8:00 AM – 5:00 PM",
    days: "Monday – Friday",
    description: "Sun Savings Bank Bogo Branch-Lite Unit at Building 2 Ground Floor serving personal savings, salary loans, and business banking.",
    photo: "./images/news-sunsavings.jpg",
    mapsQuery: "Sun Savings Bank Bogo City Centrum Taytayan Bogo City Cebu",
  },
  AFPSLAI: {
    hours: "8:00 AM – 5:00 PM",
    days: "Monday – Friday",
    description: "Armed Forces and Police Savings & Loan Association satellite office on Building 1 2nd Floor serving members across Northern Cebu.",
    photo: "./images/news-afpslai.jpg",
    mapsQuery: "AFPSLAI Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Nuat Thai": {
    hours: "12:00 PM – 12:00 AM",
    days: "Monday – Sunday",
    description: "Relaxing foot and body massage wellness studio on Building 1 2nd Floor offering traditional Thai massage and aromatherapy.",
    photo: "./images/promo-lifestyle.jpg",
    mapsQuery: "Nuat Thai Bogo City Centrum Taytayan Bogo City Cebu",
  },
  DermaSure: {
    hours: "9:00 AM – 6:00 PM",
    days: "Monday – Saturday",
    description: "DermaSure Medical Aesthetics and Wellness Center on Building 1 2nd Floor offering dermatological care and skin wellness treatments.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "DermaSure Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "LCTC Foundation, Inc.": {
    hours: "8:00 AM – 5:00 PM",
    days: "Monday – Friday",
    description: "Community and educational foundation office located on Building 1 2nd Floor serving Northern Cebu outreach and programs.",
    photo: "./images/news-lctc.jpg",
    mapsQuery: "LCTC Foundation Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Optical Clinic": {
    hours: "9:00 AM – 6:00 PM",
    days: "Monday – Sunday",
    description: "Optical and eyewear clinic located on Building 1 Ground Floor beside Rose Pharmacy offering eye exams, prescription glasses, and lenses.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Optical Clinic Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "BPO Company": {
    hours: "24/7 Corporate Operations",
    days: "Monday – Sunday",
    description: "Corporate BPO and office operations hub located on Building 1 2nd Floor.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Bogo City Centrum Taytayan Bogo City Cebu",
  },
};

const spaceCategories: { title: string; subtitle: string; tag: string; image: string; filter: Filter }[] = [
  {
    title: "Convenience & Pharmacy",
    subtitle: "High-frequency daily essentials",
    tag: "Ground Floor",
    image: "./images/centrum-corner-7eleven.jpg",
    filter: "Convenience & Pharmacy",
  },
  {
    title: "Banking & Financial",
    subtitle: "Trusted institutions & remittance",
    tag: "Building 2",
    image: "./images/centrum-day-facade.jpg",
    filter: "Banking & Pawn",
  },
  {
    title: "Retail & Lifestyle",
    subtitle: "Home variety, dining & wellness",
    tag: "Anchor Mix",
    image: "./images/centrum-night.jpg",
    filter: "Retail & Wellness",
  },
  {
    title: "Available Leasing Lots",
    subtitle: "Ready ground & 2nd-floor units",
    tag: "Open Now",
    image: "./images/promo-lifestyle.jpg",
    filter: "Available Slots",
  },
];

const newsUpdates = [
  {
    tag: "New Arrival",
    title: "LCTC Foundation, Inc. Has Arrived at Bogo City Centrum",
    date: "Jan 15, 2026",
    image: "./images/news-lctc.jpg",
  },
  {
    tag: "Financial Services",
    title: "AFPSLAI Brings Member Services Closer to Northern Cebu",
    date: "Feb 8, 2026",
    image: "./images/news-afpslai.jpg",
  },
  {
    tag: "Business Growth",
    title: "Sun Savings Bank Expands Reach at Taytayan Commercial Hub",
    date: "Mar 3, 2026",
    image: "./images/news-sunsavings.jpg",
  },
];

function BrandMark({ lot, large = false }: { lot: Lot; large?: boolean }) {
  const logoSrc = lot.logo ?? brandLogos[lot.brand];
  if (logoSrc && lot.status === "occupied") {
    return (
      <div className={`real-logo-box ${large ? "real-logo-box-lg" : "real-logo-box-sm"}`}>
        <img src={logoSrc} alt={`${lot.brand} logo`} loading="lazy" />
      </div>
    );
  }
  if (lot.status === "available") {
    return (
      <div className={`slot-icon-box slot-available ${large ? "slot-icon-lg" : "slot-icon-sm"}`} aria-label="Available commercial unit">
        <Plus size={large ? 18 : 14} strokeWidth={2.5} />
      </div>
    );
  }
  if (lot.status === "reserved") {
    return (
      <div className={`slot-icon-box slot-reserved ${large ? "slot-icon-lg" : "slot-icon-sm"}`} aria-label="Reserved commercial unit">
        <Clock size={large ? 16 : 13} strokeWidth={2.2} />
      </div>
    );
  }
  return (
    <div className={`brand-mark tone-${lot.tone} ${large ? "brand-mark-large" : ""}`} aria-label={`${lot.brand} badge`}>
      <span className="brand-mark-symbol">{lot.badge}</span>
    </div>
  );
}

// (2026-07-13) Use official LOGO_HEADER.png directly, was square jpg + HTML text
function CentrumLogo({ light = false }: { light?: boolean }) {
  return (
    <div className={`centrum-logo ${light ? "centrum-logo-light" : ""}`}>
      <img className="centrum-header-logo-img" src="./images/LOGO_HEADER.png" alt="Bogo City Centrum" />
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`status-badge status-${status}`}>
      <i />
      {status === "occupied" ? "Occupied" : status === "available" ? "Available" : "Reserved"}
    </span>
  );
}

export default function Home() {
  const [lots, setLots] = useState<Lot[]>(seedLots);
  const [activeFilter, setActiveFilter] = useState<Filter>("All Brands");
  // (2026-07-13) Added All Floors view + multi-unit vacant selection, was single floor
  const [floor, setFloor] = useState<MapFloorView>("All Floors");
  const [selectedVacantIds, setSelectedVacantIds] = useState<string[]>([]);
  // (2026-07-13) Hide Brand Studio from public; unlock via ?admin=1 or Ctrl+Shift+A
  const [isAdminMode, setIsAdminMode] = useState(
    () => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("admin") === "1"
  );
  const [adminOpen, setAdminOpen] = useState(
    () => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("admin") === "1"
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        setIsAdminMode(true);
        setAdminOpen(value => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const [selectedLotId, setSelectedLotId] = useState("BCC1 GF-01");
  // (2026-07-13) Modal state for clicked business; null on load so zero sticky outline
  const [activeStoreLot, setActiveStoreLot] = useState<Lot | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // (2026-07-13) Added context-aware inquiry modal state submitting to info@bainestdigital.com
  const [inquiryModal, setInquiryModal] = useState<{ subject: string; unitLabel: string; message: string } | null>(null);
  const [inquiryForm, setInquiryForm] = useState({ name: "", business: "", email: "", phone: "", message: "" });
  const [inquirySubmitting, setInquirySubmitting] = useState(false);

  useEffect(() => {
    if (!activeStoreLot && !inquiryModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveStoreLot(null);
        setInquiryModal(null);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onEsc);
    };
  }, [activeStoreLot, inquiryModal]);
  const [lotDropdownOpen, setLotDropdownOpen] = useState(false);
  const [draft, setDraft] = useState<Lot>(seedLots[0]);
  const [inquirySent, setInquirySent] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  // (2026-07-13) Added drag/swipe marquee refs & state, was CSS-only animation
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeDragRef = useRef({ active: false, startX: 0, startScroll: 0, moved: 0, paused: false, resumeTimer: 0 });
  const [marqueeDragging, setMarqueeDragging] = useState(false);

  const selectedLot = lots.find(lot => lot.id === selectedLotId) ?? lots[0];

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const initTimer = window.setTimeout(() => {
      if (el.scrollWidth > 0) el.scrollLeft = el.scrollWidth / 3;
    }, 60);

    let rafId = 0;
    const step = () => {
      const state = marqueeDragRef.current;
      if (!state.active && !state.paused && el.scrollWidth > 0) {
        el.scrollLeft += 0.6;
        const segment = el.scrollWidth / 3;
        if (el.scrollLeft >= segment * 2) el.scrollLeft -= segment;
      }
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => {
      window.clearTimeout(initTimer);
      window.clearTimeout(marqueeDragRef.current.resumeTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMarqueeScroll = () => {
    const el = marqueeRef.current;
    if (!el || el.scrollWidth === 0) return;
    const segment = el.scrollWidth / 3;
    if (el.scrollLeft >= segment * 2) {
      el.scrollLeft -= segment;
    } else if (el.scrollLeft <= 2) {
      el.scrollLeft += segment;
    }
  };

  const handleMarqueePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = marqueeRef.current;
    if (!el) return;
    marqueeDragRef.current.active = true;
    marqueeDragRef.current.startX = event.clientX;
    marqueeDragRef.current.startScroll = el.scrollLeft;
    marqueeDragRef.current.moved = 0;
    setMarqueeDragging(true);
    el.setPointerCapture(event.pointerId);
  };

  const handleMarqueePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = marqueeDragRef.current;
    if (!state.active || event.pointerType !== "mouse") return;
    const el = marqueeRef.current;
    if (!el) return;
    const delta = event.clientX - state.startX;
    state.moved = Math.max(state.moved, Math.abs(delta));
    el.scrollLeft = state.startScroll - delta;
    handleMarqueeScroll();
  };

  const endMarqueeDrag = (event?: React.PointerEvent<HTMLDivElement>) => {
    const state = marqueeDragRef.current;
    if (!state.active) return;
    state.active = false;
    setMarqueeDragging(false);
    if (event && marqueeRef.current?.hasPointerCapture(event.pointerId)) {
      marqueeRef.current.releasePointerCapture(event.pointerId);
    }
  };

  useEffect(() => {
    if (adminOpen) setDraft({ ...selectedLot });
  }, [adminOpen, selectedLotId]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLotDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const leasableLots = useMemo(() => lots.filter(lot => !lot.isUtility), [lots]);

  // (2026-07-13) Filter only real occupied stores for brand tabs; vacant units shown cleanly in Available Slots
  const directoryLots = useMemo(() => {
    if (activeFilter === "Available Slots") {
      return leasableLots.filter(lot => lot.status === "available");
    }
    const occupied = leasableLots.filter(lot => lot.status === "occupied");
    return occupied.filter(lot => {
      if (activeFilter === "All Brands") return true;
      if (activeFilter === "Building 1" || activeFilter === "Building 2") return lot.building === activeFilter;
      if (activeFilter === "Banking & Pawn") return /bank|pawn|remittance|finance|savings/i.test(lot.category);
      if (activeFilter === "Convenience & Pharmacy") return /convenience|pharmacy|health|supermarket|dermatology|eyewear/i.test(lot.category);
      return /retail|wellness|massage|improvement|community|education|office|bpo|dining/i.test(lot.category);
    });
  }, [activeFilter, leasableLots]);

  const occupiedCount = useMemo(() => leasableLots.filter(lot => lot.status === "occupied").length, [leasableLots]);
  const availableCount = useMemo(() => leasableLots.filter(lot => lot.status === "available").length, [leasableLots]);

  const getWingFloorLots = (building: Building, targetFloor: Floor) =>
    lots.filter(lot => lot.building === building && lot.floor === targetFloor);

  const toggleVacantSelection = (lot: Lot) => {
    if (lot.status !== "available") return;
    setSelectedVacantIds(prev => (prev.includes(lot.id) ? prev.filter(id => id !== lot.id) : [...prev, lot.id]));
  };

  const selectedVacantLots = useMemo(
    () => lots.filter(lot => selectedVacantIds.includes(lot.id)),
    [lots, selectedVacantIds]
  );

  const updateDraftFromPreset = (preset: string) => {
    if (preset === "Available") {
      setDraft({ ...draft, brand: "Available Unit", category: "Retail / F&B", status: "available", badge: "+", tone: "green", logo: undefined });
    } else if (preset === "Reserved") {
      setDraft({ ...draft, brand: "Reserved Unit", category: "Retail / Services", status: "reserved", badge: "R", tone: "amber", logo: undefined });
    } else {
      const details = brandDetails[preset];
      setDraft({
        ...draft,
        brand: preset,
        category: details.category,
        status: "occupied",
        area: details.area,
        badge: details.badge,
        tone: details.tone,
        logo: details.logo,
      });
    }
  };

  const saveDraft = () => {
    setLots(current => current.map(lot => (lot.id === draft.id ? { ...draft } : lot)));
    setSelectedLotId(draft.id);
  };

  const chooseLot = (lot: Lot) => {
    if (lot.isUtility) return;
    setSelectedLotId(lot.id);
    if (lot.status === "available") {
      toggleVacantSelection(lot);
    } else if (lot.status === "occupied") {
      setActiveStoreLot(lot);
    }
    if (adminOpen) setDraft({ ...lot });
  };

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // (2026-07-13) Open context-aware inquiry modal with pre-filled template, was toast only
  const openInquiry = (subject: string, unitLabel: string, message: string) => {
    setInquiryModal({ subject, unitLabel, message });
    setInquiryForm(prev => ({ ...prev, message }));
  };

  const handleInquirySubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!inquiryModal || inquirySubmitting) return;
    setInquirySubmitting(true);
    const payload = {
      _subject: `Bogo City Centrum — ${inquiryModal.subject}`,
      _template: "table",
      _captcha: "false",
      Inquiry_Type: inquiryModal.subject,
      Selected_Unit: inquiryModal.unitLabel,
      Name: inquiryForm.name,
      Business_Name: inquiryForm.business || "N/A",
      Email: inquiryForm.email,
      Phone: inquiryForm.phone,
      Message: inquiryForm.message,
    };
    try {
      const response = await fetch("https://formsubmit.co/ajax/info@bainestdigital.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("FormSubmit request failed");
      setInquiryModal(null);
      setInquiryForm({ name: "", business: "", email: "", phone: "", message: "" });
      setInquirySent(true);
      window.setTimeout(() => setInquirySent(false), 4500);
    } catch {
      const mailtoBody = [
        `Inquiry: ${inquiryModal.subject}`,
        `Selected Space: ${inquiryModal.unitLabel}`,
        `Name: ${inquiryForm.name}`,
        `Business: ${inquiryForm.business || "N/A"}`,
        `Email: ${inquiryForm.email}`,
        `Phone: ${inquiryForm.phone}`,
        "",
        inquiryForm.message,
      ].join("\n");
      window.location.href = `mailto:info@bainestdigital.com?subject=${encodeURIComponent(`Bogo City Centrum — ${inquiryModal.subject}`)}&body=${encodeURIComponent(mailtoBody)}`;
      setInquiryModal(null);
    } finally {
      setInquirySubmitting(false);
    }
  };

  return (
    <div className="site-shell">
      {/* Clean White Top Navigation Bar */}
      <header className="topbar">
        <div className="brand-ribbon" aria-hidden="true" />
        <div className="topbar-inner">
          <a href="#home" className="brand-link" onClick={() => setMenuOpen(false)}>
            <CentrumLogo />
          </a>
          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            {/* (2026-07-13) Put Spaces before Site Map in nav, was after Site Map */}
            <a href="#spaces" onClick={() => setMenuOpen(false)}>Spaces</a>
            <a href="#map" onClick={() => setMenuOpen(false)}>Site Map</a>
            <a href="#brands" onClick={() => setMenuOpen(false)}>Directory</a>
            <a href="#leasing" onClick={() => setMenuOpen(false)}>Leasing</a>
            <a href="#updates" onClick={() => setMenuOpen(false)}>Updates</a>
          </nav>
          <div className="top-actions">
            {/* (2026-07-13) Hide Brand Studio button from public navbar, was always visible */}
            {isAdminMode && (
              <button
                className={`studio-nav-btn ${adminOpen ? "active" : ""}`}
                onClick={() => {
                  setAdminOpen(value => !value);
                  scrollTo("map");
                }}
              >
                <Pencil size={14} /> Brand Studio
              </button>
            )}
            {/* (2026-07-13) Shortened header CTA label to Inquire, was Inquire to Lease */}
            <button
              className="accent-button top-cta"
              onClick={() =>
                openInquiry(
                  "General Leasing Inquiry",
                  "General Commercial Space",
                  "Hello Bogo City Centrum Leasing Team,\n\nI would like to inquire about available commercial spaces for lease at Bogo City Centrum in Taytayan, Bogo City. Please share available units, rates, and leasing requirements."
                )
              }
            >
              Inquire <ArrowRight size={15} />
            </button>
            <button className="menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(value => !value)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* (2026-07-13) Switched hero to Centrum Landing Jp.png with refined copy & trust row */}
        <section id="home" className="hero-banner">
          <div className="hero-bg-media" aria-hidden="true">
            <img src="./images/centrum-landing-jp.png" alt="Bogo City Centrum exterior in Taytayan, Bogo City" />
            <div className="hero-scrim" />
          </div>
          <div className="container hero-content">
            <div className="hero-copy-block">
              {/* (2026-07-13) Simplified hero location label, was bordered dual-text pill */}
              <div className="hero-location-pill">
                <MapPin size={14} />
                <span>TAYTAYAN, BOGO CITY, CEBU</span>
              </div>
              {/* (2026-07-13) Line-broke "for" onto line 3 so headline stays clear of building */}
              <h1>
                Northern Cebu&apos;s<br />
                <span className="hero-accent">Commercial Hub</span><br />
                for Everyday Brands
              </h1>
              <p className="hero-subtitle">
                Shopping, healthcare, banking, dining, and essential services united across two parallel commercial
                wings with wide central parking.
              </p>
              <div className="hero-cta-row">
                <button className="accent-button hero-primary-cta" onClick={() => scrollTo("map")}>
                  Explore 2D Site Map <ArrowRight size={16} />
                </button>
                <button className="ghost-light-button" onClick={() => scrollTo("brands")}>
                  Browse Brand Directory
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Overlapping 4-Pillar Strip */}
        <section className="pillars-strip-wrap">
          <div className="container">
            <div className="pillars-card">
              <div className="pillar-item">
                <div className="pillar-icon icon-blue"><ShieldCheck size={21} /></div>
                <div>
                  <h3>Prime Highway Visibility</h3>
                  <p>High-exposure frontage along the Taytayan commercial corridor</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon icon-sky"><Car size={21} /></div>
                <div>
                  <h3>Central Parking Plaza</h3>
                  <p>Wide customer parking bays directly between Building 1 &amp; 2</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon icon-green"><Store size={21} /></div>
                <div>
                  <h3>Proven National Anchors</h3>
                  <p>7-Eleven, Rose Pharmacy, MR.DIY, LandBank, AFPSLAI &amp; more</p>
                </div>
              </div>
              <div className="pillar-item">
                <div className="pillar-icon icon-blue"><Building2 size={21} /></div>
                <div>
                  <h3>Flexible Lot Footprints</h3>
                  <p>44 sqm to 212 sqm ground and second-floor commercial spaces</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Famous Anchor Tenants Logo Carousel */}
        <section className="logo-carousel-section" aria-label="Anchor tenants at Bogo City Centrum">
          <div className="container">
            <p className="carousel-label">ESTABLISHED BRANDS &amp; ANCHOR TENANTS AT CENTRUM</p>
          </div>
          {/* (2026-07-13) Draggable desktop/tablet/mobile marquee, was CSS animation */}
          <div
            ref={marqueeRef}
            className={`logo-marquee-viewport ${marqueeDragging ? "is-dragging" : ""}`}
            onScroll={handleMarqueeScroll}
            onPointerDown={handleMarqueePointerDown}
            onPointerMove={handleMarqueePointerMove}
            onPointerUp={endMarqueeDrag}
            onPointerCancel={endMarqueeDrag}
            onMouseEnter={() => {
              marqueeDragRef.current.paused = true;
            }}
            onMouseLeave={() => {
              marqueeDragRef.current.paused = false;
            }}
            onTouchStart={() => {
              window.clearTimeout(marqueeDragRef.current.resumeTimer);
              marqueeDragRef.current.paused = true;
            }}
            onTouchEnd={() => {
              marqueeDragRef.current.resumeTimer = window.setTimeout(() => {
                marqueeDragRef.current.paused = false;
              }, 700);
            }}
          >
            <div className="logo-marquee-track">
              {[...carouselBrands, ...carouselBrands, ...carouselBrands].map((item, idx) => (
                <button
                  key={`${item.name}-${idx}`}
                  type="button"
                  className="carousel-logo-tile"
                  onClick={() => {
                    if (marqueeDragRef.current.moved > 6) {
                      marqueeDragRef.current.moved = 0;
                      return;
                    }
                    const found = lots.find(l => l.id === item.lotId);
                    if (found) chooseLot(found);
                    scrollTo("brands");
                  }}
                >
                  <img src={item.logo} alt={item.name} draggable={false} />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* (2026-07-13) Moved Spaces above 2D Site Map, was below Site Map */}
        <section id="spaces" className="spaces-section section-space">
          <div className="container spaces-grid">
            <div className="spaces-copy">
              <div className="kicker-bar"><span /> COMMERCIAL OFFERINGS</div>
              <h2>Spaces Built for Everyday Foot Traffic</h2>
              <p className="section-lede">
                Whether you are opening a flagship retail branch, a financial service center, or a modern wellness
                studio, Bogo City Centrum offers clean tropical architecture, shaded walkways, and steady daily
                community visits.
              </p>
              <div className="spaces-highlight-list">
                <span><Check size={15} /> Ground &amp; second-floor commercial units</span>
                <span><Check size={15} /> Illuminated architectural signage frontage</span>
              </div>
              <button className="accent-button" onClick={() => scrollTo("brands")}>
                Explore All Spaces <ArrowRight size={16} />
              </button>
            </div>
            <div className="spaces-photo-grid">
              {spaceCategories.map(item => (
                <button
                  key={item.title}
                  className="space-photo-card"
                  onClick={() => {
                    setActiveFilter(item.filter);
                    scrollTo("brands");
                  }}
                >
                  <div className="space-photo-thumb">
                    <img src={item.image} alt={item.title} />
                    <span className="space-photo-tag">{item.tag}</span>
                  </div>
                  <div className="space-photo-meta">
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                    <span className="space-arrow-circle"><ArrowRight size={15} /></span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* (2026-07-13) Compact 1-screen 2D street map with U-turn, CR/Palawan aisles & SVG trees */}
        <section id="map" className="map-section section-space">
          <div className="container map-wide-container">
            <div className="map-header-row">
              <div>
                <div className="kicker-bar"><span /> PLAN YOUR PRESENCE</div>
                <h2>2D Street-View Site Map</h2>
                <p className="section-lede">
                  Simple top-down guide to Building 1, Building 2, and parking. Click any store to view details, or
                  click one or more green Vacant squares to inquire for leasing.
                </p>
              </div>
              <div className="map-selected-pill">
                <span>
                  {selectedLot.building} · {selectedLot.floor === "Ground Floor" ? "1st Floor" : "2nd Floor"}
                </span>
                <strong>
                  {selectedLot.id} · {selectedLot.brand} ({selectedLot.units} {selectedLot.units === 1 ? "Unit" : "Units"})
                </strong>
              </div>
            </div>

            <div className="map-toolbar">
              <div className="floor-switcher">
                <span>View</span>
                <button className={floor === "All Floors" ? "active" : ""} onClick={() => setFloor("All Floors")}>
                  All Floors
                </button>
                <button className={floor === "Ground Floor" ? "active" : ""} onClick={() => setFloor("Ground Floor")}>
                  1st Floor
                </button>
                <button className={floor === "Second Floor" ? "active" : ""} onClick={() => setFloor("Second Floor")}>
                  2nd Floor
                </button>
              </div>
              <div className="map-legend">
                <span><i className="legend-dot legend-occupied" /> Store</span>
                <span><i className="legend-dot legend-available" /> Vacant (Click to Select)</span>
                <span><i className="legend-dot legend-utility" /> CR &amp; Stairs</span>
              </div>
              {isAdminMode && (
                <button className={`studio-button ${adminOpen ? "active" : ""}`} onClick={() => setAdminOpen(v => !v)}>
                  <PanelRightOpen size={16} /> {adminOpen ? "Close Brand Studio" : "Open Brand Studio"}
                </button>
              )}
            </div>

            <div className={`map-workspace ${isAdminMode && adminOpen ? "with-drawer" : ""}`}>
              <div className="site-map-card">
                {/* (2026-07-13) Added mobile swipe indicator above 2D map, was desktop-only */}
                <div className="map-mobile-swipe-hint" aria-hidden="true">
                  <ArrowLeft size={13} /> Swipe map left or right to view all units <ArrowRight size={13} />
                </div>
                <div className="street-map-scroll">
                  <div className="street-map-board">
                    {/* (2026-07-13) Removed all trees; clean highway curb, was green tree strip */}
                    <div className="highway-column" aria-label="Taytayan National Highway">
                      <div className="highway-curb" aria-hidden="true" />
                      <div className="highway-asphalt">
                        <span className="highway-name">TAYTAYAN HIGHWAY</span>
                        <div className="highway-car car-down" aria-hidden="true" />
                        <div className="highway-car car-up" aria-hidden="true" />
                      </div>
                    </div>

                    {/* (2026-07-13) Uniform clean tile sizes across all floors, was tapered/variable heights */}
                    <div className="compound-column">
                      {(floor === "All Floors" || floor === "Second Floor") && (() => {
                        const b1SfLots = getWingFloorLots("Building 1", "Second Floor");
                        const b1SfCols = b1SfLots.reduce((sum, l) => sum + l.units, 0);
                        return (
                        <div className="wing-floor-block wing-a-2f">
                          <div className="wing-floor-head">
                            <strong>BUILDING 1 · 2ND FLOOR</strong>
                            <span>Upstairs Stores &amp; Offices · 2 Open Units</span>
                          </div>
                          <div className="unit-grid-12" style={{ gridTemplateColumns: `repeat(${b1SfCols}, minmax(0, 1fr))` }}>
                            {b1SfLots.map(lot => {
                              const isVacantSelected = selectedVacantIds.includes(lot.id);
                              if (lot.isUtility) {
                                return (
                                  <div key={lot.id} className="unit-tile unit-utility" style={{ gridColumn: `span ${lot.units}` }}>
                                    <span>CR &amp;</span>
                                    <small>Stairs</small>
                                  </div>
                                );
                              }
                              const shortLabel = lot.brand === "LCTC Foundation, Inc." ? "LCTC" : lot.brand;
                              const shortCode = lot.id.replace(/^BCC\d\s+/, "");
                              return (
                                <button
                                  key={lot.id}
                                  type="button"
                                  style={{ gridColumn: `span ${lot.units}` }}
                                  data-units={lot.units}
                                  className={`unit-tile ${lot.status} ${activeStoreLot?.id === lot.id ? "focused" : ""} ${isVacantSelected ? "vacant-picked" : ""}`}
                                  onClick={() => chooseLot(lot)}
                                >
                                  {isVacantSelected && <span className="picked-check"><Check size={11} /></span>}
                                  {lot.logo ? (
                                    <>
                                      <img className="unit-logo-img" src={lot.logo} alt={lot.brand} />
                                      <span className="unit-sub">{shortLabel}</span>
                                    </>
                                  ) : lot.status === "available" ? (
                                    <>
                                      <strong className="vacant-title">{isVacantSelected ? "Selected" : "Vacant"}</strong>
                                      <span className="vacant-id">{shortCode}</span>
                                      <span className="vacant-area">{lot.area.toFixed(2)} sqm</span>
                                    </>
                                  ) : (
                                    <>
                                      <strong className="unit-name-text">{lot.brand}</strong>
                                      <span className="unit-sub">
                                        {lot.units} {lot.units === 1 ? "Unit" : "Units"}
                                      </span>
                                    </>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        );
                      })()}

                      {(floor === "All Floors" || floor === "Ground Floor") && (() => {
                        const b1GfLots = getWingFloorLots("Building 1", "Ground Floor");
                        const b1GfCols = b1GfLots.reduce((sum, l) => sum + l.units, 0);
                        return (
                        <div className="wing-floor-block wing-a-1f">
                          <div className="wing-floor-head">
                            <strong>BUILDING 1 · 1ST FLOOR (GROUND)</strong>
                            <span>Exit Side · 2 Open Units</span>
                          </div>
                          <div className="unit-grid-12" style={{ gridTemplateColumns: `repeat(${b1GfCols}, minmax(0, 1fr))` }}>
                            {b1GfLots.map(lot => {
                              const isVacantSelected = selectedVacantIds.includes(lot.id);
                              if (lot.isUtility) {
                                return (
                                  <div key={lot.id} className="unit-tile unit-utility" style={{ gridColumn: `span ${lot.units}` }}>
                                    <span>CR &amp;</span>
                                    <small>Stairs</small>
                                  </div>
                                );
                              }
                              const shortLabel = lot.brand === "Palawan Pawnshop" ? "Palawan" : lot.brand;
                              const shortCode = lot.id.replace(/^BCC\d\s+/, "");
                              return (
                                <button
                                  key={lot.id}
                                  type="button"
                                  style={{ gridColumn: `span ${lot.units}` }}
                                  data-units={lot.units}
                                  className={`unit-tile ${lot.status} ${activeStoreLot?.id === lot.id ? "focused" : ""} ${isVacantSelected ? "vacant-picked" : ""}`}
                                  onClick={() => chooseLot(lot)}
                                >
                                  {isVacantSelected && <span className="picked-check"><Check size={11} /></span>}
                                  {lot.logo ? (
                                    <>
                                      <img className="unit-logo-img" src={lot.logo} alt={lot.brand} />
                                      <span className="unit-sub">{shortLabel}</span>
                                    </>
                                  ) : lot.status === "available" ? (
                                    <>
                                      <strong className="vacant-title">{isVacantSelected ? "Selected" : "Vacant"}</strong>
                                      <span className="vacant-id">{shortCode}</span>
                                      <span className="vacant-area">{lot.area.toFixed(2)} sqm</span>
                                    </>
                                  ) : (
                                    <>
                                      <strong className="unit-name-text">{lot.brand}</strong>
                                      <span className="unit-sub">{lot.units} {lot.units === 1 ? "Unit" : "Units"}</span>
                                    </>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        );
                      })()}

                      {/* (2026-07-13) Gray plant boxes without trees; last box spans to last CR */}
                      <div className="street-parking-corridor">
                        <div className="gate-column">
                          <div className="gate-pill gate-exit">
                            <ArrowLeft size={13} /> EXIT
                          </div>
                          <div className="gate-pill gate-entrance">
                            ENTRANCE <ArrowRight size={13} />
                          </div>
                        </div>

                        {/* (2026-07-13) Aligned parking road gap to Col 7 CR & Stairs (6+1+4+1+5) */}
                        <div className="parking-asphalt-body">
                          <div className="parking-bay-grid-13">
                            <div className="parking-bay-group" style={{ gridColumn: "span 6" }}>
                              {Array.from({ length: 21 }).map((_, i) => <i key={i} />)}
                            </div>
                            <div className="parking-road-gap" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="parking-bay-group" style={{ gridColumn: "span 4" }}>
                              {Array.from({ length: 14 }).map((_, i) => <i key={i} />)}
                            </div>
                            <div className="parking-road-gap" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="parking-bay-group" style={{ gridColumn: "span 5" }}>
                              {Array.from({ length: 17 }).map((_, i) => <i key={i} />)}
                            </div>
                          </div>

                          <div className="median-grid-12">
                            <div className="plant-island" style={{ gridColumn: "span 6" }} aria-hidden="true" />
                            <div className="road-cutout" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="plant-island" style={{ gridColumn: "span 4" }} aria-hidden="true" />
                            <div className="road-cutout" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="plant-island" style={{ gridColumn: "span 5" }} aria-hidden="true" />
                          </div>

                          <div className="parking-bay-grid-13">
                            <div className="parking-bay-group" style={{ gridColumn: "span 6" }}>
                              {Array.from({ length: 21 }).map((_, i) => <i key={i} />)}
                            </div>
                            <div className="parking-road-gap" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="parking-bay-group" style={{ gridColumn: "span 4" }}>
                              {Array.from({ length: 14 }).map((_, i) => <i key={i} />)}
                            </div>
                            <div className="parking-road-gap" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="parking-bay-group" style={{ gridColumn: "span 5" }}>
                              {Array.from({ length: 17 }).map((_, i) => <i key={i} />)}
                            </div>
                          </div>
                        </div>
                      </div>

                      {(floor === "All Floors" || floor === "Ground Floor") && (() => {
                        const b2GfLots = getWingFloorLots("Building 2", "Ground Floor");
                        const b2GfCols = b2GfLots.reduce((sum, l) => sum + l.units, 0);
                        return (
                        <div className="wing-floor-block wing-b-1f">
                          <div className="wing-floor-head">
                            <strong>BUILDING 2 · 1ST FLOOR (GROUND)</strong>
                            <span>Main Entrance Side · 1 Open Unit</span>
                          </div>
                          <div className="unit-grid-12 unit-grid-uniform" style={{ gridTemplateColumns: `repeat(${b2GfCols}, minmax(0, 1fr))` }}>
                            {b2GfLots.map(lot => {
                              const isVacantSelected = selectedVacantIds.includes(lot.id);
                              if (lot.isUtility) {
                                return (
                                  <div key={lot.id} className="unit-tile unit-utility" style={{ gridColumn: `span ${lot.units}` }}>
                                    <span>CR &amp;</span>
                                    <small>Stairs</small>
                                  </div>
                                );
                              }
                              const shortCode = lot.id.replace(/^BCC\d\s+/, "");
                              return (
                                <button
                                  key={lot.id}
                                  type="button"
                                  style={{ gridColumn: `span ${lot.units}` }}
                                  data-units={lot.units}
                                  className={`unit-tile ${lot.status} ${activeStoreLot?.id === lot.id ? "focused" : ""} ${isVacantSelected ? "vacant-picked" : ""}`}
                                  onClick={() => chooseLot(lot)}
                                >
                                  {isVacantSelected && <span className="picked-check"><Check size={11} /></span>}
                                  {lot.logo ? (
                                    <>
                                      <img className="unit-logo-img" src={lot.logo} alt={lot.brand} />
                                      <span className="unit-sub">{lot.brand}</span>
                                    </>
                                  ) : lot.status === "available" ? (
                                    <>
                                      <strong className="vacant-title">{isVacantSelected ? "Selected" : "Vacant"}</strong>
                                      <span className="vacant-id">{shortCode}</span>
                                      <span className="vacant-area">{lot.area.toFixed(2)} sqm</span>
                                    </>
                                  ) : (
                                    <>
                                      <strong className="unit-name-text">{lot.brand}</strong>
                                      <span className="unit-sub">{lot.units} {lot.units === 1 ? "Unit" : "Units"}</span>
                                    </>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        );
                      })()}

                      {(floor === "All Floors" || floor === "Second Floor") && (() => {
                        const b2SfLots = getWingFloorLots("Building 2", "Second Floor");
                        const b2SfCols = b2SfLots.reduce((sum, l) => sum + l.units, 0);
                        return (
                        <div className="wing-floor-block wing-b-2f">
                          <div className="wing-floor-head">
                            <strong>BUILDING 2 · 2ND FLOOR</strong>
                            <span>14 Units Open · Click 1 or Multiple Units to Lease</span>
                          </div>
                          <div className="unit-grid-12 unit-grid-uniform" style={{ gridTemplateColumns: `repeat(${b2SfCols}, minmax(0, 1fr))` }}>
                            {b2SfLots.map(lot => {
                              const isVacantSelected = selectedVacantIds.includes(lot.id);
                              if (lot.isUtility) {
                                return (
                                  <div key={lot.id} className="unit-tile unit-utility" style={{ gridColumn: `span ${lot.units}` }}>
                                    <span>CR &amp;</span>
                                    <small>Stairs</small>
                                  </div>
                                );
                              }
                              const shortCode = lot.id.replace(/^BCC\d\s+/, "");
                              return (
                                <button
                                  key={lot.id}
                                  type="button"
                                  style={{ gridColumn: `span ${lot.units}` }}
                                  data-units={lot.units}
                                  className={`unit-tile ${lot.status} ${activeStoreLot?.id === lot.id ? "focused" : ""} ${isVacantSelected ? "vacant-picked" : ""}`}
                                  onClick={() => chooseLot(lot)}
                                >
                                  {isVacantSelected && <span className="picked-check"><Check size={11} /></span>}
                                  <strong className="vacant-title">{isVacantSelected ? "Selected" : "Vacant"}</strong>
                                  <span className="vacant-id">{shortCode}</span>
                                  <span className="vacant-area">{lot.area.toFixed(2)} sqm</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>

                {/* (2026-07-13) Show multi-unit leasing bar when vacant units are picked */}
                {selectedVacantLots.length > 0 && (
                  <div className="vacant-selection-bar">
                    <div className="vacant-selection-info">
                      <strong>
                        {selectedVacantLots.length} Open {selectedVacantLots.length === 1 ? "Unit" : "Units"} Selected
                      </strong>
                      <span>
                        {selectedVacantLots.map(l => l.id).join(" + ")} ·{" "}
                        {selectedVacantLots.reduce((sum, l) => sum + l.area, 0).toFixed(2)} sqm total
                      </span>
                    </div>
                    <div className="vacant-selection-actions">
                      <button type="button" className="clear-selection-btn" onClick={() => setSelectedVacantIds([])}>
                        Clear
                      </button>
                      <button
                        type="button"
                        className="accent-button selection-inquire-btn"
                        onClick={() => {
                          const ids = selectedVacantLots.map(l => l.id).join(", ");
                          const totalSqm = selectedVacantLots.reduce((sum, l) => sum + l.area, 0).toFixed(2);
                          openInquiry(
                            `Multi-Unit Leasing Inquiry (${ids})`,
                            `${selectedVacantLots.length} ${selectedVacantLots.length === 1 ? "Unit" : "Units"}: ${ids} (Est. ${totalSqm} sqm)`,
                            `Hello Bogo City Centrum Leasing Team,\n\nI selected the following vacant unit(s) on the 2D site map:\n• Units: ${ids}\n• Total: ${selectedVacantLots.length} ${selectedVacantLots.length === 1 ? "unit" : "units"} (approx. ${totalSqm} sqm)\n\nPlease share availability, combined leasing rates, and next steps.`
                          );
                        }}
                      >
                        Inquire for Selected {selectedVacantLots.length === 1 ? "Unit" : "Units"} <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="map-footnote">
                  <span><Asterisk size={13} /> Click any green Vacant square to select 1, 2, or more units to lease together.</span>
                  <span>Swipe left or right on mobile to view the full wing layout.</span>
                </div>
              </div>

              {isAdminMode && adminOpen && (
                <aside className="admin-drawer">
                  <div className="drawer-head">
                    <div>
                      <p className="section-kicker">ADMIN STUDIO</p>
                      <h3>Brand Studio</h3>
                    </div>
                    <button className="drawer-close" aria-label="Close admin studio" onClick={() => setAdminOpen(false)}>
                      <X size={18} />
                    </button>
                  </div>
                  <p className="drawer-note">
                    Select any lot to swap its tenant, area, or occupancy status live on the map and directory.
                  </p>

                  <div className="drawer-field" ref={dropdownRef}>
                    <label>Selected lot</label>
                    <button
                      type="button"
                      className={`custom-dropdown-trigger ${lotDropdownOpen ? "open" : ""}`}
                      onClick={() => setLotDropdownOpen(v => !v)}
                    >
                      <span>{draft.id} · {draft.building} · {draft.floor}</span>
                      <ChevronDown size={15} />
                    </button>
                    {lotDropdownOpen && (
                      <div className="custom-dropdown-menu" role="listbox">
                        {lots.map(lot => (
                          <button
                            type="button"
                            key={lot.id}
                            className={`custom-dropdown-item ${draft.id === lot.id ? "active" : ""}`}
                            onClick={() => {
                              setSelectedLotId(lot.id);
                              setDraft({ ...lot });
                              setFloor(lot.floor);
                              setLotDropdownOpen(false);
                            }}
                          >
                            <strong>{lot.id}</strong>
                            <span>{lot.brand} ({lot.floor === "Ground Floor" ? "GF" : "2F"})</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="drawer-field">
                    <label>One-click presets</label>
                    <div className="preset-grid">
                      {presetBrands.map(preset => (
                        <button
                          key={preset}
                          type="button"
                          className={
                            draft.brand === (preset === "Available" ? "Available Unit" : preset === "Reserved" ? "Reserved Unit" : preset)
                              ? "selected"
                              : ""
                          }
                          onClick={() => updateDraftFromPreset(preset)}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="drawer-field">
                    <label htmlFor="brand-name">Brand / business name</label>
                    <input
                      id="brand-name"
                      value={draft.brand}
                      onChange={event => setDraft({ ...draft, brand: event.target.value })}
                    />
                  </div>

                  <div className="drawer-two-col">
                    <div className="drawer-field">
                      <label htmlFor="brand-category">Category</label>
                      <input
                        id="brand-category"
                        value={draft.category}
                        onChange={event => setDraft({ ...draft, category: event.target.value })}
                      />
                    </div>
                    <div className="drawer-field">
                      <label htmlFor="brand-area">Area (sqm)</label>
                      <input
                        id="brand-area"
                        type="number"
                        value={draft.area}
                        onChange={event => setDraft({ ...draft, area: Number(event.target.value) })}
                      />
                    </div>
                  </div>

                  <div className="drawer-field">
                    <label>Occupancy status</label>
                    <div className="status-segment">
                      {(["occupied", "available", "reserved"] as Status[]).map(status => (
                        <button
                          type="button"
                          key={status}
                          className={draft.status === status ? `active ${status}` : ""}
                          onClick={() => setDraft({ ...draft, status })}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button type="button" className="accent-button save-full-btn" onClick={saveDraft}>
                    <Check size={16} /> Save Lot Changes
                  </button>
                </aside>
              )}
            </div>
          </div>
        </section>

        {/* (2026-07-13) Compact scannable Brand Directory, removed bulky cards & extra photo block */}
        <section id="brands" className="dark-directory-section compact-directory-section">
          <div className="container">
            <div className="directory-compact-header">
              <div>
                <div className="kicker-bar kicker-light"><span /> STORE DIRECTORY</div>
                <h2>Stores &amp; Services at Bogo City Centrum</h2>
              </div>
              <p className="directory-compact-sub">
                Click any business to view branch hours, photo, and directions.
              </p>
            </div>

            <div className="filter-row">
              {(
                [
                  "All Brands",
                  "Building 1",
                  "Building 2",
                  "Banking & Pawn",
                  "Convenience & Pharmacy",
                  "Retail & Wellness",
                  "Available Slots",
                ] as Filter[]
              ).map(filter => (
                <button
                  key={filter}
                  className={`filter-pill ${activeFilter === filter ? "active" : ""}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  {filter === "Available Slots" && <span className="filter-count">{availableCount}</span>}
                </button>
              ))}
            </div>

            {activeFilter === "Available Slots" ? (
              <div className="vacant-summary-grid">
                {[
                  { building: "Building 1" as Building, floor: "Ground Floor" as Floor, label: "Building 1 · Ground Floor" },
                  { building: "Building 1" as Building, floor: "Second Floor" as Floor, label: "Building 1 · 2nd Floor" },
                  { building: "Building 2" as Building, floor: "Ground Floor" as Floor, label: "Building 2 · Ground Floor" },
                  { building: "Building 2" as Building, floor: "Second Floor" as Floor, label: "Building 2 · 2nd Floor" },
                ].map(group => {
                  const openUnits = leasableLots.filter(
                    l => l.status === "available" && l.building === group.building && l.floor === group.floor
                  );
                  if (openUnits.length === 0) return null;
                  const unitCodes = openUnits.map(u => `${u.id} (${u.area.toFixed(2)} sqm)`).join(", ");
                  return (
                    <div key={group.label} className="vacant-summary-card">
                      <div className="vacant-summary-top">
                        <strong>{group.label}</strong>
                        <span className="vacant-count-pill">{openUnits.length} Open</span>
                      </div>
                      <p className="vacant-summary-codes">Units: {unitCodes}</p>
                      <div className="vacant-summary-actions">
                        <button
                          type="button"
                          className="vacant-map-link"
                          onClick={() => {
                            setFloor(group.floor);
                            scrollTo("map");
                          }}
                        >
                          <MapPin size={14} /> View on 2D Map
                        </button>
                        <button
                          type="button"
                          className="accent-button vacant-inquire-sm"
                          onClick={() =>
                            openInquiry(
                              `${group.label} Leasing Inquiry`,
                              `${group.label} (${openUnits.length} Open Units)`,
                              `Hello Bogo City Centrum Leasing Team,\n\nI would like to inquire about available commercial units on ${group.label} (Units: ${unitCodes}).\n\nPlease share rates and availability.`
                            )
                          }
                        >
                          Inquire <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="compact-brand-grid">
                {directoryLots.map(lot => (
                  <button
                    key={lot.id}
                    type="button"
                    className="compact-brand-row"
                    onClick={() => chooseLot(lot)}
                  >
                    <BrandMark lot={lot} />
                    <div className="compact-brand-info">
                      <strong>{lot.brand}</strong>
                      <span>
                        {lot.category} · {lot.building.replace("Building ", "Bldg ")} {lot.floor === "Ground Floor" ? "1F" : "2F"}
                      </span>
                    </div>
                    <ArrowRight size={15} className="compact-brand-arrow" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Clean 4-Column Metrics Strip */}
        <section className="metrics-band">
          <div className="container metrics-grid">
            <div className="metric-cell">
              <div className="metric-icon icon-blue"><Building2 size={23} /></div>
              <div>
                <strong>2</strong>
                <span>Parallel Wings</span>
              </div>
            </div>
            <div className="metric-cell">
              <div className="metric-icon icon-green"><Store size={23} /></div>
              <div>
                <strong>{occupiedCount}+</strong>
                <span>Active Anchor Brands</span>
              </div>
            </div>
            <div className="metric-cell">
              <div className="metric-icon icon-sky"><Landmark size={23} /></div>
              <div>
                <strong>{leasableLots.reduce((sum, item) => sum + item.units, 0)}</strong>
                <span>Commercial Units</span>
              </div>
            </div>
            <div className="metric-cell">
              <div className="metric-icon icon-blue"><Users size={23} /></div>
              <div>
                <strong>100%</strong>
                <span>Central Plaza Access</span>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Centrum Split Showcase */}
        <section className="why-section section-space">
          <div className="container why-grid">
            <div className="why-copy">
              <div className="kicker-bar"><span /> WHY CHOOSE CENTRUM</div>
              <h2>Commercial Presence in Every Detail</h2>
              <p className="section-lede">
                Crafted with clean modern architecture, warm timber louver accents, covered walkways, and effortless
                customer parking directly off the Taytayan corridor.
              </p>
              <ul className="why-checklist">
                {[
                  "High-visibility landmark destination in Taytayan, Bogo City",
                  "Dedicated central parking plaza directly between both wings",
                  "Balanced tenant mix across banking, health, retail & wellness",
                  "Illuminated architectural frontage built for day and evening traffic",
                ].map(point => (
                  <li key={point}>
                    <span className="check-badge"><Check size={13} /></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <button
                className="accent-button"
                onClick={() =>
                  openInquiry(
                    "Schedule a Site Visit",
                    "Taytayan Site Tour",
                    "Hello Bogo City Centrum Team,\n\nI would like to schedule a site visit at Bogo City Centrum in Taytayan, Bogo City to inspect available commercial units and parking access.\n\nPreferred date/time:"
                  )
                }
              >
                Schedule a Site Visit <ArrowRight size={16} />
              </button>
            </div>
            <div className="why-visual">
              <div className="why-photo-frame">
                <img src="./images/centrum-corner-7eleven.jpg" alt="Bogo City Centrum corner architecture" />
              </div>
              <div className="why-caption-card">
                <strong>Modern · Accessible · Thriving</strong>
                <span>Taytayan, Bogo City, Cebu</span>
              </div>
            </div>
          </div>
        </section>


        {/* 4-Step Leasing Process Section */}
        <section id="leasing" className="process-section section-space">
          <div className="container">
            <div className="process-top">
              <div className="process-heading">
                <div className="kicker-bar"><span /> OUR LEASING PROCESS</div>
                <h2>Simple Steps to Your Next Location</h2>
                <p className="section-lede">
                  We keep commercial leasing clear and straightforward — from selecting your ideal lot on our site map
                  to welcoming your first customers in Bogo City.
                </p>
              </div>
              <div className="process-accent-photo">
                <img src="./images/promo-community.jpg" alt="Bogo City Centrum exterior" />
              </div>
            </div>

            <div className="process-timeline">
              {[
                { num: "01", icon: MousePointer2, title: "Pick a Lot", text: "Review available footprints and neighboring anchor brands." },
                { num: "02", icon: MapPin, title: "Visit Taytayan Site", text: "Walk the central plaza, frontage, and customer access." },
                { num: "03", icon: Send, title: "Confirm Terms", text: "Align on unit handover, fit-out schedule, and lease terms." },
                { num: "04", icon: Store, title: "Open Your Doors", text: "Launch your brand at the Lifestyle Mall of the North." },
              ].map(step => (
                <div key={step.num} className="process-step">
                  <div className="step-circle">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* (2026-07-13) Revamped CTA band into framed card with high-contrast contact cards */}
        <section className="cta-split-section section-space">
          <div className="container">
            <div className="cta-split-grid">
              <div className="cta-split-left">
                <img src="./images/centrum-night.jpg" alt="Bogo City Centrum at night" />
                <div className="cta-split-scrim" />
                <div className="cta-split-copy">
                  <div className="kicker-bar kicker-light"><span /> GET STARTED</div>
                  <h2>Let&apos;s Grow Your Brand in Northern Cebu</h2>
                  <p>
                    Have a commercial space in mind? Connect with our leasing desk for floor plans, unit availability, and
                    private site tours.
                  </p>
                  <div className="cta-action-row">
                    <button
                      type="button"
                      className="accent-button"
                      onClick={() =>
                        openInquiry(
                          "Request Leasing Kit",
                          "Leasing Kit & Floor Plans",
                          "Hello Bogo City Centrum Leasing Team,\n\nPlease send me your official Leasing Kit, floor plans, and current list of open commercial units at Bogo City Centrum."
                        )
                      }
                    >
                      Request Leasing Kit <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      className="cta-ghost-button"
                      onClick={() =>
                        openInquiry(
                          "Schedule Private Site Tour",
                          "Site Visit Request",
                          "Hello Bogo City Centrum Team,\n\nI would like to schedule a site tour to inspect available units in Building 1 and Building 2."
                        )
                      }
                    >
                      Schedule Site Tour
                    </button>
                  </div>
                  <div className="cta-availability-note">
                    <span className="cta-live-dot" /> {availableCount} Open Commercial Units · Building 1 &amp; Building 2
                  </div>
                </div>
              </div>

              <div className="cta-split-right">
                <div className="cta-contact-head">
                  <span className="cta-contact-eyebrow">DIRECT CONTACTS</span>
                  <h3>Speak With Our Team</h3>
                </div>
                <div className="cta-contact-list">
                  <a href="tel:+639758187101" className="contact-detail-item contact-detail-btn">
                    <div className="contact-icon contact-icon-green"><Phone size={18} /></div>
                    <div className="contact-detail-body">
                      <span className="contact-role-tag role-leasing">Leasing · Sherylou</span>
                      <strong>+63 975 818 7101</strong>
                    </div>
                    <span className="contact-card-arrow"><ArrowRight size={15} /></span>
                  </a>
                  <a href="tel:09204417517" className="contact-detail-item contact-detail-btn">
                    <div className="contact-icon"><Phone size={18} /></div>
                    <div className="contact-detail-body">
                      <span className="contact-role-tag">Building Admin · Mariane Cañastra</span>
                      <strong>0920 441 7517</strong>
                    </div>
                    <span className="contact-card-arrow"><ArrowRight size={15} /></span>
                  </a>
                  <button
                    type="button"
                    className="contact-detail-item contact-detail-btn"
                    onClick={() =>
                      openInquiry(
                        "Email Contact Inquiry",
                        "Direct Message to info@bainestdigital.com",
                        "Hello Bogo City Centrum Team,\n\nI have a question regarding leasing and business spaces at Bogo City Centrum."
                      )
                    }
                  >
                    <div className="contact-icon"><Mail size={18} /></div>
                    <div className="contact-detail-body">
                      <span className="contact-role-tag">Send a Direct Message</span>
                      <strong>info@bainestdigital.com</strong>
                    </div>
                    <span className="contact-card-arrow"><ArrowRight size={15} /></span>
                  </button>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Bogo+City+Centrum+Taytayan+Bogo+City+Cebu"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-detail-item contact-detail-btn"
                  >
                    <div className="contact-icon"><MapPin size={18} /></div>
                    <div className="contact-detail-body">
                      <span className="contact-role-tag">Taytayan, Bogo City</span>
                      <strong>Cebu 6010, Philippines</strong>
                    </div>
                    <span className="contact-card-arrow"><ExternalLink size={14} /></span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Updates & Tenant Announcements */}
        <section id="updates" className="updates-section section-space">
          <div className="container">
            <div className="updates-header">
              <div>
                <div className="kicker-bar"><span /> LATEST UPDATES &amp; ANNOUNCEMENTS</div>
                <h2>Growing With the Northern Cebu Community</h2>
              </div>
              <button className="plain-text-link" onClick={() => scrollTo("brands")}>
                View All Tenants <ArrowRight size={15} />
              </button>
            </div>
            <div className="updates-grid">
              {newsUpdates.map(item => (
                <article key={item.title} className="update-card">
                  <div className="update-thumb">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="update-body">
                    <span className="update-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <time>{item.date}</time>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Dark Royal Navy Structured Footer */}
      <footer id="location" className="footer">
        <div className="brand-ribbon" aria-hidden="true" />
        <div className="container footer-main">
          <div className="footer-brand">
            <CentrumLogo light />
            <p>
              The Lifestyle Mall of the North — bringing shopping, banking, healthcare, and everyday convenience closer
              to Bogo City and Northern Cebu.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#spaces">Commercial Spaces</a>
            <a href="#brands">Brand Directory</a>
            <a href="#map">2D Site Map</a>
            <a href="#leasing">Leasing Process</a>
          </div>
          <div>
            <h4>Commercial Mix</h4>
            <a href="#brands" onClick={() => setActiveFilter("Convenience & Pharmacy")}>Convenience &amp; Pharmacy</a>
            <a href="#brands" onClick={() => setActiveFilter("Banking & Pawn")}>Banking &amp; Remittance</a>
            <a href="#brands" onClick={() => setActiveFilter("Retail & Wellness")}>Retail &amp; Wellness</a>
            <a href="#brands" onClick={() => setActiveFilter("Available Slots")}>Available Leasing Lots</a>
          </div>
          <div>
            <h4>Contact Us</h4>
            {/* (2026-07-13) Added official Leasing & Admin numbers in footer, was placeholder */}
            <a href="tel:+639758187101" className="footer-contact-btn">
              <Phone size={14} /> Leasing (Sherylou): +63 975 818 7101
            </a>
            <a href="tel:09204417517" className="footer-contact-btn">
              <Phone size={14} /> Admin (Mariane Cañastra): 0920 441 7517
            </a>
            <button
              type="button"
              className="footer-contact-btn"
              onClick={() =>
                openInquiry(
                  "Email Inquiry",
                  "Direct Message to info@bainestdigital.com",
                  "Hello Bogo City Centrum Team,\n\nI would like to inquire about commercial leasing at Bogo City Centrum."
                )
              }
            >
              <Mail size={14} /> info@bainestdigital.com
            </button>
            <p className="footer-contact-line"><MapPin size={14} /> Taytayan, Bogo City, Cebu</p>
            {/* (2026-07-13) Hide footer Brand Studio button from public, was visible */}
            {isAdminMode && (
              <button
                className="footer-studio-btn"
                onClick={() => {
                  setAdminOpen(true);
                  scrollTo("map");
                }}
              >
                <Pencil size={13} /> Open Admin Brand Studio
              </button>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <span>© 2026 Bogo City Centrum. All rights reserved.</span>
            {/* (2026-07-13) Added creator credit in footer bottom, was location tagline */}
            <span>Made by John Paul Inso @bainest &amp; John Errol Duazo</span>
          </div>
        </div>
      </footer>

      {/* (2026-07-13) Business detail modal with logo, branch photo, hours & Google Maps */}
      {activeStoreLot && (() => {
        const profile = branchProfiles[activeStoreLot.brand] ?? {
          hours: "9:00 AM – 6:00 PM",
          days: "Monday – Sunday",
          description: `${activeStoreLot.brand} located at ${activeStoreLot.building}, ${activeStoreLot.floor === "Ground Floor" ? "1st Floor" : "2nd Floor"}, Bogo City Centrum.`,
          photo: "./images/centrum-day-facade.jpg",
          mapsQuery: `${activeStoreLot.brand} Bogo City Centrum Taytayan Bogo City Cebu`,
        };
        return (
          <div className="store-modal-backdrop" role="dialog" aria-modal="true" aria-label={activeStoreLot.brand} onClick={() => setActiveStoreLot(null)}>
            <div className="store-modal-card" onClick={event => event.stopPropagation()}>
              <div className="store-modal-photo">
                <img src={profile.photo} alt={`${activeStoreLot.brand} branch at Bogo City Centrum`} />
                <button type="button" className="store-modal-close" aria-label="Close store details" onClick={() => setActiveStoreLot(null)}>
                  <X size={18} />
                </button>
                <span className="store-modal-floor-tag">
                  {activeStoreLot.building} · {activeStoreLot.floor === "Ground Floor" ? "1st Floor" : "2nd Floor"}
                </span>
              </div>
              <div className="store-modal-body">
                <div className="store-modal-head">
                  {activeStoreLot.logo ? (
                    <div className="store-modal-logo">
                      <img src={activeStoreLot.logo} alt={`${activeStoreLot.brand} logo`} />
                    </div>
                  ) : (
                    <div className="store-modal-logo store-modal-logo-fallback">
                      <Store size={22} />
                    </div>
                  )}
                  <div>
                    <h3>{activeStoreLot.brand}</h3>
                    <p>{activeStoreLot.category}</p>
                  </div>
                </div>

                <p className="store-modal-desc">{profile.description}</p>

                <div className="store-modal-meta-grid">
                  <div className="store-meta-item">
                    <Clock size={16} />
                    <div>
                      <strong>{profile.hours}</strong>
                      <span>{profile.days}</span>
                    </div>
                  </div>
                  <div className="store-meta-item">
                    <MapPin size={16} />
                    <div>
                      <strong>Unit {activeStoreLot.id} ({activeStoreLot.units} {activeStoreLot.units === 1 ? "Unit" : "Units"})</strong>
                      <span>Bogo City Centrum, Taytayan</span>
                    </div>
                  </div>
                </div>

                <div className="store-modal-actions">
                  <a
                    className="accent-button store-maps-link"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.mapsQuery)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps <ExternalLink size={15} />
                  </a>
                  <button type="button" className="store-close-secondary" onClick={() => setActiveStoreLot(null)}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* (2026-07-13) Context-aware Contact & Leasing Inquiry Modal submitting to info@bainestdigital.com */}
      {inquiryModal && (
        <div
          className="store-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={inquiryModal.subject}
          onClick={() => setInquiryModal(null)}
        >
          <div className="inquiry-modal-card" onClick={event => event.stopPropagation()}>
            <div className="inquiry-modal-head">
              <div>
                <span className="inquiry-modal-eyebrow">BOGO CITY CENTRUM LEASING</span>
                <h3>{inquiryModal.subject}</h3>
              </div>
              <button
                type="button"
                className="inquiry-modal-close"
                aria-label="Close contact form"
                onClick={() => setInquiryModal(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="inquiry-unit-pill">
              <MapPin size={14} />
              <span>{inquiryModal.unitLabel}</span>
            </div>

            <form className="inquiry-form" onSubmit={handleInquirySubmit}>
              <div className="inquiry-form-grid">
                <label className="inquiry-field">
                  <span>Full Name *</span>
                  <input
                    type="text"
                    required
                    placeholder="Juan Dela Cruz"
                    value={inquiryForm.name}
                    onChange={e => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                  />
                </label>
                <label className="inquiry-field">
                  <span>Business / Brand Name</span>
                  <input
                    type="text"
                    placeholder="Optional"
                    value={inquiryForm.business}
                    onChange={e => setInquiryForm({ ...inquiryForm, business: e.target.value })}
                  />
                </label>
                <label className="inquiry-field">
                  <span>Email Address *</span>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={inquiryForm.email}
                    onChange={e => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                  />
                </label>
                <label className="inquiry-field">
                  <span>Phone / Mobile *</span>
                  <input
                    type="tel"
                    required
                    placeholder="+63 9XX XXX XXXX"
                    value={inquiryForm.phone}
                    onChange={e => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                  />
                </label>
              </div>

              <label className="inquiry-field">
                <span>Inquiry Message *</span>
                <textarea
                  rows={5}
                  required
                  value={inquiryForm.message}
                  onChange={e => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                />
              </label>

              <div className="inquiry-form-footer">
                <span className="inquiry-recipient-note">
                  Sends to info@bainestdigital.com · Call Leasing: +63 975 818 7101
                </span>
                <div className="inquiry-form-actions">
                  <button type="button" className="store-close-secondary" onClick={() => setInquiryModal(null)}>
                    Cancel
                  </button>
                  <button type="submit" className="accent-button inquiry-submit-btn" disabled={inquirySubmitting}>
                    {inquirySubmitting ? "Sending..." : "Send Inquiry"} <Send size={15} />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {inquirySent && (
        <div className="toast" role="status">
          <Check size={16} /> Inquiry sent to info@bainestdigital.com — our team will reply shortly.
        </div>
      )}
    </div>
  );
}
