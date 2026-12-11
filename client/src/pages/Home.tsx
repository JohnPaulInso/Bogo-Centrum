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
  Globe,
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

// (2026-07-13) Wired user-uploaded official logos for Sun Savings, Katipunan, NorthMed, AI Dental & Play Planet
const brandLogos: Record<string, string> = {
  "7-Eleven": "./images/logos/7-eleven.png",
  "Rose Pharmacy": "./images/logos/rose-pharmacy.webp",
  "MR.DIY": "./images/logos/mr-diy.png",
  LandBank: "./images/logos/landbank.svg",
  "Palawan Pawnshop": "./images/logos/palawan-pawnshop.png",
  "Sun Savings": "./images/logos/sun-savings.png?v=2",
  "Nuat Thai": "./images/logos/nuat-thai.png",
  AFPSLAI: "./images/logos/afpslai.png",
  "LCTC Foundation, Inc.": "./images/logos/lctc-foundation.png",
  "Robinsons Supermarket": "./images/logos/robinsons-supermarket.webp",
  Proweaver: "./images/logos/proweaver.png",
  Asialink: "./images/logos/asialink.png",
  "Katipunan Bank": "./images/logos/katipunan-bank.png?v=2",
  "Celebrity Optical": "./images/logos/celebrity-optical.png",
  "Northmed Clinic": "./images/logos/northmed.png",
  "Northmed Renal Dialysis Center": "./images/logos/northmed.png",
  "AI Dental Clinic": "./images/logos/ai-dental.png",
  "P-Planet Play House": "./images/logos/play-planet.png",
  "The Studio": "./images/logos/the-studio.svg",
  "Bogo City Centrum Office": "./favicon.png",
};

// (2026-07-13) Synced carousel logos with new official tenant uploads
const carouselBrands = [
  { name: "7-Eleven", logo: "./images/logos/7-eleven.png", lotId: "BCC1 GF-01" },
  { name: "Rose Pharmacy", logo: "./images/logos/rose-pharmacy.webp", lotId: "BCC1 GF-04" },
  { name: "Celebrity Optical", logo: "./images/logos/celebrity-optical.png", lotId: "BCC1 GF-06" },
  { name: "MR.DIY", logo: "./images/logos/mr-diy.png", lotId: "BCC1 SF-01" },
  { name: "Robinsons Supermarket", logo: "./images/logos/robinsons-supermarket.webp", lotId: "BCC2 GF-01" },
  { name: "LandBank", logo: "./images/logos/landbank.svg", lotId: "BCC1 GF-14" },
  { name: "Palawan Pawnshop", logo: "./images/logos/palawan-pawnshop.png", lotId: "BCC1 GF-12" },
  { name: "Northmed Renal Dialysis Center", logo: "./images/logos/northmed.png", lotId: "BCC1 GF-09" },
  { name: "Sun Savings", logo: "./images/logos/sun-savings.png?v=2", lotId: "BCC2 GF-06" },
  { name: "Katipunan Bank", logo: "./images/logos/katipunan-bank.png?v=2", lotId: "BCC1 SF-08" },
  { name: "Proweaver", logo: "./images/logos/proweaver.png", lotId: "BCC1 SF-07" },
  { name: "AI Dental Clinic", logo: "./images/logos/ai-dental.png", lotId: "BCC1 SF-10" },
  { name: "Asialink", logo: "./images/logos/asialink.png", lotId: "BCC1 SF-15" },
  { name: "Nuat Thai", logo: "./images/logos/nuat-thai.png", lotId: "BCC1 SF-14" },
  { name: "P-Planet Play House", logo: "./images/logos/play-planet.png", lotId: "BCC1 SF-16" },
];

// (2026-07-13) Exact 19-col Building 1 2F layout matching user walkthrough & CR@7/19
const seedLots: Lot[] = [
  // Building 1 — 2nd Floor (19 cols: MR.DIY 5U + Vacant 1U + CR@7 + Proweaver 2U + Katipunan Bank 1U + Vacant 1U + AI Dental 1U + Vacant 1U + Vacant 1U + Nuat Thai 1U + Asialink 1U + Play Planet 1U + Centrum Office 1U + CR@19)
  { id: "BCC1 SF-01", building: "Building 1", floor: "Second Floor", brand: "MR.DIY", category: "Home Improvement & Variety", area: 362, units: 5, status: "occupied", badge: "MR", tone: "yellow", logo: brandLogos["MR.DIY"] },
  { id: "BCC1 SF-06", building: "Building 1", floor: "Second Floor", brand: "Available Unit", category: "Office / Retail", area: 72.4, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "CR-1-2F-1", building: "Building 1", floor: "Second Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
  { id: "BCC1 SF-07", building: "Building 1", floor: "Second Floor", brand: "Proweaver", category: "BPO & Web Design Office", area: 138.68, units: 2, status: "occupied", badge: "PW", tone: "blue", logo: brandLogos["Proweaver"] },
  { id: "BCC1 SF-08", building: "Building 1", floor: "Second Floor", brand: "Katipunan Bank", category: "Banking & Financial Services", area: 65, units: 1, status: "occupied", badge: "KB", tone: "blue", logo: brandLogos["Katipunan Bank"] },
  // (2026-07-13) Marked SF-09 and SF-11 as yellow reserved units, was available
  { id: "BCC1 SF-09", building: "Building 1", floor: "Second Floor", brand: "Reserved", category: "Reserved Unit", area: 65, units: 1, status: "reserved", badge: "R", tone: "amber" },
  { id: "BCC1 SF-10", building: "Building 1", floor: "Second Floor", brand: "AI Dental Clinic", category: "Dental & Oral Care Clinic", area: 65, units: 1, status: "occupied", badge: "AD", tone: "teal", logo: brandLogos["AI Dental Clinic"] },
  { id: "BCC1 SF-11", building: "Building 1", floor: "Second Floor", brand: "Reserved", category: "Reserved Unit", area: 60, units: 1, status: "reserved", badge: "R", tone: "amber" },
  { id: "BCC1 SF-12", building: "Building 1", floor: "Second Floor", brand: "Available Unit", category: "Office / Wellness", area: 47.12, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC1 SF-14", building: "Building 1", floor: "Second Floor", brand: "Nuat Thai", category: "Foot & Body Massage Wellness", area: 56, units: 1, status: "occupied", badge: "NT", tone: "teal", logo: brandLogos["Nuat Thai"] },
  { id: "BCC1 SF-15", building: "Building 1", floor: "Second Floor", brand: "Asialink", category: "Finance & Lending Office", area: 54, units: 1, status: "occupied", badge: "AL", tone: "blue", logo: brandLogos["Asialink"] },
  { id: "BCC1 SF-16", building: "Building 1", floor: "Second Floor", brand: "P-Planet Play House", category: "Family Indoor Playground", area: 60, units: 1, status: "occupied", badge: "PP", tone: "green", logo: brandLogos["P-Planet Play House"] },
  { id: "BCC1 SF-17", building: "Building 1", floor: "Second Floor", brand: "Bogo City Centrum Office", category: "Building Admin & Leasing", area: 55, units: 1, status: "occupied", badge: "BC", tone: "blue", logo: brandLogos["Bogo City Centrum Office"] },
  { id: "CR-1-2F-2", building: "Building 1", floor: "Second Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },

  // Building 1 — 1st Floor / Ground Floor (19 cols: 7-11 2U + Vacant 1U + Rose 2U + Celebrity Optical 1U + CR@7 + Vacant 1U + Northmed Clinic 1U + Northmed Dialysis 3U + Palawan 1U + Vacant 1U + LandBank 4U + CR@19)
  { id: "BCC1 GF-01", building: "Building 1", floor: "Ground Floor", brand: "7-Eleven", category: "Convenience Store", area: 138.68, units: 2, status: "occupied", badge: "7", tone: "red", logo: brandLogos["7-Eleven"] },
  { id: "BCC1 GF-03", building: "Building 1", floor: "Ground Floor", brand: "Available Unit", category: "Retail / F&B", area: 95.54, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC1 GF-04", building: "Building 1", floor: "Ground Floor", brand: "Rose Pharmacy", category: "Pharmacy & Health", area: 138.68, units: 2, status: "occupied", badge: "R", tone: "rose", logo: brandLogos["Rose Pharmacy"] },
  { id: "BCC1 GF-06", building: "Building 1", floor: "Ground Floor", brand: "Celebrity Optical", category: "Eyewear & Eye Care Clinic", area: 69.34, units: 1, status: "occupied", badge: "CO", tone: "teal", logo: brandLogos["Celebrity Optical"] },
  { id: "CR-1-1F-1", building: "Building 1", floor: "Ground Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
  { id: "BCC1 GF-07", building: "Building 1", floor: "Ground Floor", brand: "Available Unit", category: "Retail / Services", area: 69.34, units: 1, status: "available", badge: "+", tone: "green" },
  { id: "BCC1 GF-08", building: "Building 1", floor: "Ground Floor", brand: "Northmed Clinic", category: "Medical & Outpatient Clinic", area: 69.34, units: 1, status: "occupied", badge: "NC", tone: "teal", logo: brandLogos["Northmed Clinic"] },
  { id: "BCC1 GF-09", building: "Building 1", floor: "Ground Floor", brand: "Northmed Renal Dialysis Center", category: "Renal Dialysis & Medical Care", area: 208.02, units: 3, status: "occupied", badge: "NM", tone: "teal", logo: brandLogos["Northmed Renal Dialysis Center"] },
  { id: "BCC1 GF-12", building: "Building 1", floor: "Ground Floor", brand: "Palawan Pawnshop", category: "Remittance, Pawn & Money Transfer", area: 69.34, units: 1, status: "occupied", badge: "P", tone: "yellow", logo: brandLogos["Palawan Pawnshop"] },
  // (2026-07-13) Marked GF-13 as reserved yellow unit (no tenant yet), was available
  { id: "BCC1 GF-13", building: "Building 1", floor: "Ground Floor", brand: "Reserved", category: "Reserved Unit", area: 65, units: 1, status: "reserved", badge: "R", tone: "amber" },
  { id: "BCC1 GF-14", building: "Building 1", floor: "Ground Floor", brand: "LandBank", category: "Banking & Financial Services", area: 260, units: 4, status: "occupied", badge: "LB", tone: "blue", logo: brandLogos["LandBank"] },
  { id: "CR-1-1F-2", building: "Building 1", floor: "Ground Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },

  // (2026-07-13) Building 2 GF: Robinsons 5U, Sun Savings 1U, CR@7, 2U + 7U yellow Reserved, CR@17
  { id: "BCC2 GF-01", building: "Building 2", floor: "Ground Floor", brand: "Robinsons Supermarket", category: "Supermarket & Groceries", area: 319.5, units: 5, status: "occupied", badge: "RS", tone: "red", logo: brandLogos["Robinsons Supermarket"] },
  { id: "BCC2 GF-06", building: "Building 2", floor: "Ground Floor", brand: "Sun Savings", category: "Bank & Consumer Finance", area: 63.9, units: 1, status: "occupied", badge: "SUN", tone: "sun", logo: brandLogos["Sun Savings"] },
  { id: "CR-2-1F-1", building: "Building 2", floor: "Ground Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
  { id: "BCC2 GF-07", building: "Building 2", floor: "Ground Floor", brand: "Reserved", category: "Reserved Unit", area: 120.24, units: 2, status: "reserved", badge: "R", tone: "amber" },
  { id: "BCC2 GF-09", building: "Building 2", floor: "Ground Floor", brand: "Reserved", category: "Reserved Unit", area: 301.5, units: 7, status: "reserved", badge: "R", tone: "amber" },
  { id: "CR-2-1F-2", building: "Building 2", floor: "Ground Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },

  // (2026-07-13) Building 2 2F: 14 open units + The Studio (last unit) + CR@7 & CR@17 (17 cols)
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
  { id: "BCC2 SF-16", building: "Building 2", floor: "Second Floor", brand: "The Studio", category: "Creative & Photography Studio", area: 31.8, units: 1, status: "occupied", badge: "TS", tone: "blue", logo: brandLogos["The Studio"] },
  { id: "CR-2-2F-2", building: "Building 2", floor: "Second Floor", brand: "CR & Stairs", category: "Common Facility", area: 0, units: 1, status: "occupied", badge: "CR", tone: "blue", isUtility: true },
];

const presetBrands = [
  "7-Eleven",
  "Rose Pharmacy",
  "Celebrity Optical",
  "Northmed Clinic",
  "Northmed Renal Dialysis Center",
  "MR.DIY",
  "Proweaver",
  "Katipunan Bank",
  "Asialink",
  "AI Dental Clinic",
  "P-Planet Play House",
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
  "7-Eleven": { category: "Convenience Store", area: 138.68, badge: "7", tone: "red", logo: brandLogos["7-Eleven"] },
  "Rose Pharmacy": { category: "Pharmacy & Health", area: 138.68, badge: "R", tone: "rose", logo: brandLogos["Rose Pharmacy"] },
  "Celebrity Optical": { category: "Eyewear & Eye Care Clinic", area: 69.34, badge: "CO", tone: "teal", logo: brandLogos["Celebrity Optical"] },
  "Northmed Clinic": { category: "Medical & Outpatient Clinic", area: 69.34, badge: "NC", tone: "teal", logo: brandLogos["Northmed Clinic"] },
  "Northmed Renal Dialysis Center": { category: "Renal Dialysis & Medical Care", area: 208.02, badge: "NM", tone: "teal", logo: brandLogos["Northmed Renal Dialysis Center"] },
  "Palawan Pawnshop": { category: "Remittance, Pawn & Money Transfer", area: 69.34, badge: "P", tone: "yellow", logo: brandLogos["Palawan Pawnshop"] },
  "Nuat Thai": { category: "Foot & Body Massage Wellness", area: 56, badge: "NT", tone: "teal", logo: brandLogos["Nuat Thai"] },
  "Sun Savings": { category: "Bank & Consumer Finance", area: 63.9, badge: "SUN", tone: "sun", logo: brandLogos["Sun Savings"] },
  "MR.DIY": { category: "Home Improvement & Variety", area: 362, badge: "MR", tone: "yellow", logo: brandLogos["MR.DIY"] },
  LandBank: { category: "Banking & Financial Services", area: 208.02, badge: "LB", tone: "blue", logo: brandLogos["LandBank"] },
  AFPSLAI: { category: "Financial & Savings Association", area: 62, badge: "AF", tone: "teal", logo: brandLogos["AFPSLAI"] },
  "LCTC Foundation, Inc.": { category: "Community & Education", area: 52, badge: "LC", tone: "blue", logo: brandLogos["LCTC Foundation, Inc."] },
  "Robinsons Supermarket": { category: "Supermarket & Groceries", area: 255.6, badge: "RS", tone: "red", logo: brandLogos["Robinsons Supermarket"] },
  Asialink: { category: "Finance & Lending Office", area: 108, badge: "AL", tone: "blue", logo: brandLogos["Asialink"] },
  Proweaver: { category: "BPO & Web Design Office", area: 195, badge: "PW", tone: "blue", logo: brandLogos["Proweaver"] },
  "Katipunan Bank": { category: "Banking & Financial Services", area: 58.27, badge: "KB", tone: "blue", logo: brandLogos["Katipunan Bank"] },
  "AI Dental Clinic": { category: "Dental & Oral Care Clinic", area: 65, badge: "AD", tone: "teal", logo: brandLogos["AI Dental Clinic"] },
  "P-Planet Play House": { category: "Family Indoor Playground", area: 60, badge: "PP", tone: "green", logo: brandLogos["P-Planet Play House"] },
  "The Studio": { category: "Creative & Photography Studio", area: 31.8, badge: "TS", tone: "blue", logo: brandLogos["The Studio"] },
};

// (2026-07-13) Added official tenant phone, email & Facebook per tenant page
type BranchProfile = {
  hours: string;
  days: string;
  phone?: string;
  landline?: string;
  email?: string;
  facebook?: string;
  website?: string;
  tagline: string;
  description: string;
  story: string[];
  highlights: string[];
  visitNote: string;
  photo: string;
  mapsQuery: string;
};

const branchProfiles: Record<string, BranchProfile> = {
  "7-Eleven": {
    hours: "Open 24 Hours",
    days: "Monday – Sunday",
    phone: "0905 405 5280",
    email: "leponelizabeth@gmail.com",
    facebook: "Erizabesu Lepon",
    tagline: "Round-the-clock convenience at the Taytayan Highway corner of Bogo City Centrum.",
    description: "24/7 convenience store at the Building 1 highway corner offering fresh snacks, beverages, bills payment, and everyday essentials.",
    story: [
      "Positioned right at the front corner of Building 1 facing Taytayan Highway, 7-Eleven serves commuters, Bogo residents, and late-night travelers around the clock.",
      "Whether you need a quick morning coffee, ready-to-eat meals, CLiQQ bills payment, or e-wallet cash-in, this flagship two-unit branch keeps daily essentials accessible 24 hours a day."
    ],
    highlights: [
      "24/7 fresh meals, City Blends coffee, Slurpee, and cold beverages",
      "CLiQQ kiosk for bills payment, mobile load, and e-wallet top-ups",
      "Direct highway visibility with quick stop-and-go parking access"
    ],
    visitNote: "Located at the front-left corner of Building 1 Ground Floor right beside the Exit lane.",
    photo: "./images/centrum-corner-7eleven.jpg",
    mapsQuery: "7-Eleven Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Rose Pharmacy": {
    hours: "8:00 AM – 8:00 PM",
    days: "Monday – Sunday",
    phone: "0908 893 5148",
    landline: "(032) 254-5108",
    facebook: "Centrum Rpi Bogo",
    tagline: "Trusted Visayas pharmacy offering complete medicines, call & pick-up ordering, and everyday health essentials.",
    description: "Trusted Philippine drugstore at Building 1 Ground Floor offering prescription medicines, OTC healthcare, and personal care items.",
    story: [
      "Rose Pharmacy brings decades of reliable pharmaceutical care to Bogo City Centrum's Ground Floor retail strip. Occupying two spacious units, the branch provides well-stocked prescription fulfillment, call-and-pick-up ordering, and friendly pharmacist guidance.",
      "Families visiting Bogo City Centrum for groceries, banking, or clinic appointments can conveniently pick up maintenance medicines, vitamins, and personal care items in one stop."
    ],
    highlights: [
      "Full prescription and over-the-counter medicine counter",
      "Call & Pick-Up ordering available via 0908 893 5148 or (032) 254-5108",
      "Steps away from Celebrity Optical and central parking bays"
    ],
    visitNote: "Located on Building 1 Ground Floor directly below MR.DIY and beside Celebrity Optical.",
    photo: "./images/centrum-night.jpg",
    mapsQuery: "Rose Pharmacy Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Celebrity Optical": {
    hours: "9:00 AM – 6:00 PM",
    days: "Monday – Sunday",
    phone: "0917 773 0233",
    email: "celebrityoptical@gmail.com",
    facebook: "CELEBRITY OPTICAL",
    tagline: "Cebu's trusted eye care clinic and optical boutique led by Dr. Christine Fernandez.",
    description: "Celebrity Optical clinic at Building 1 Ground Floor beside Rose Pharmacy offering eye exams, prescription glasses, and lenses.",
    story: [
      "Founded by optometrist Dr. Christine Fernandez and known across Cebu including SM Seaside City Cebu and The Hospital at Maayo, Celebrity Optical brings professional eye care and stylish eyewear directly to Northern Cebu at Bogo City Centrum.",
      "Situated beside Rose Pharmacy on Building 1 Ground Floor, visitors can book thorough computerized eye checkups and choose from contemporary frames, anti-radiation lenses, progressive eyeglasses, and contact lenses."
    ],
    highlights: [
      "Comprehensive computerized eye examination and refraction",
      "Wide collection of prescription frames, sunglasses, and coated lenses",
      "Convenient ground-floor location beside Rose Pharmacy and CR & Stairs"
    ],
    visitNote: "Located at Unit BCC1 GF-06 on Building 1 Ground Floor, right next to Rose Pharmacy.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Celebrity Optical Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Northmed Clinic": {
    hours: "8:00 AM – 5:00 PM",
    days: "Monday – Saturday",
    phone: "0917 700 5065",
    email: "northmed.bogocentrum@gmail.com",
    facebook: "Northmed Bogo Centrum",
    tagline: "Accessible outpatient consultations and primary medical care on Building 1 Ground Floor.",
    description: "Northmed Clinic occupies a dedicated ground-floor unit beside Northmed Renal Dialysis Center in Building 1 for consultations and checkups.",
    story: [
      "Northmed Clinic provides convenient outpatient consultations and primary healthcare services right on Building 1 Ground Floor, directly beside Northmed Renal Dialysis Center.",
      "Patients and families can easily schedule medical checkups with level ground-floor entry and direct parking access right outside the clinic."
    ],
    highlights: [
      "Outpatient medical consultations and follow-up checkups",
      "Directly connected beside Northmed Renal Dialysis Center",
      "Convenient ground-floor access near Rose Pharmacy and central parking"
    ],
    visitNote: "Located at Unit BCC1 GF-08 on Building 1 Ground Floor right beside Northmed Renal Dialysis Center.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Northmed Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Northmed Renal Dialysis Center": {
    hours: "6:00 AM – 6:00 PM",
    days: "Monday – Saturday",
    phone: "0917 700 5065",
    landline: "(032) 517-8884",
    email: "northmed.bogocentrum@gmail.com",
    facebook: "Northmed Bogo Centrum",
    tagline: "PhilHealth-accredited renal dialysis center serving Northern Cebu families.",
    description: "Northmed Renal Dialysis Center occupies three ground-floor units between Northmed Clinic and Palawan Pawnshop in Building 1.",
    story: [
      "Northmed Renal Dialysis Center is a vital healthcare anchor at Bogo City Centrum, spanning three connected Ground Floor units right beside Northmed Clinic. Supporting PhilHealth and local medical assistance programs, the center eliminates long travel times for Northern Cebu dialysis patients.",
      "With level ground-floor entry, wide shaded walkways, and direct central parking right outside the doors, patients and caregivers enjoy safe, stress-free drop-off and pickup."
    ],
    highlights: [
      "Spacious three-unit outpatient renal dialysis facility",
      "Easy ground-floor wheelchair and drop-off access from central parking",
      "Directly beside Northmed Clinic, Palawan Pawnshop, and Rose Pharmacy"
    ],
    visitNote: "Located on Building 1 Ground Floor between Northmed Clinic and Palawan Pawnshop.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Northmed Renal Dialysis Center Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "MR.DIY": {
    hours: "9:00 AM – 7:00 PM",
    days: "Monday – Sunday",
    phone: "0935 009 4416",
    email: "rtm.balaworenntoy12@gmail.com",
    tagline: "Always Low Prices across five expansive units of hardware, homeware, and everyday finds.",
    description: "Five-unit home improvement and variety anchor on Building 1 2nd Floor carrying hardware, household goods, stationery, and everyday finds.",
    story: [
      "Spanning five full units along the front half of Building 1's Second Floor, MR.DIY is Northern Cebu's go-to destination for affordable household essentials, tools, school supplies, electronics accessories, and home organization.",
      "Its bright, wide-aisle layout sits directly above 7-Eleven and Rose Pharmacy, drawing steady daily foot traffic from homeowners, students, and local businesses across Bogo and neighboring towns."
    ],
    highlights: [
      "Five-unit flagship floor carrying thousands of everyday items",
      "Hardware, household goods, electrical, stationery, toys, and car accessories",
      "Easy access from the Building 1 central staircase"
    ],
    visitNote: "Located on Building 1 Second Floor spanning Units BCC1 SF-01 to SF-05 above 7-Eleven and Rose Pharmacy.",
    photo: "./images/centrum-night.jpg",
    mapsQuery: "MR.DIY Bogo City Centrum Taytayan Bogo City Cebu",
  },
  LandBank: {
    hours: "8:30 AM – 4:00 PM (ATM 24/7)",
    days: "Monday – Friday",
    phone: "0917 623 4020",
    email: "lbpbogo7@gmail.com",
    tagline: "Full-service Land Bank of the Philippines branch with 24/7 ATM convenience.",
    description: "Full-service Land Bank of the Philippines branch at Building 1 Ground Floor providing deposits, remittances, loans, and 24/7 ATM access.",
    story: [
      "As a premier government financial anchor at Bogo City Centrum, LandBank serves individuals, civil servants, agribusinesses, and enterprises throughout Northern Cebu.",
      "Occupying four prime Ground Floor units at the rear wing of Building 1, the branch offers spacious tellering counters, account services, and round-the-clock ATM access right along the central parking plaza."
    ],
    highlights: [
      "Full branch banking: deposits, withdrawals, loans, and government transactions",
      "24/7 ATM kiosks accessible from the shaded ground-floor walkway",
      "Ample central parking directly in front of the branch"
    ],
    visitNote: "Located on Building 1 Ground Floor beside Northmed Renal Dialysis Center.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "LandBank Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Palawan Pawnshop": {
    hours: "8:00 AM – 5:30 PM",
    days: "Monday – Sunday",
    phone: "0917 824 4643",
    email: "cebubogo-chbogo@palawanpawnshop.com",
    facebook: "Palawan Pawnshop - Palawan Express Pera Padala",
    tagline: "Fast, reliable domestic remittances, pawning, bills payment, and money transfers.",
    description: "Palawan Pawnshop & Palawan Express Pera Padala branch offering fast domestic remittances, pawning, bills payment, and e-loading.",
    story: [
      "Palawan Pawnshop – Palawan Express Pera Padala delivers quick, affordable financial services on Building 1 Ground Floor. Customers rely on the branch daily for sending and receiving remittances, jewelry pawning, and paying utility bills.",
      "Situated right beside Northmed and near LandBank, it anchors Bogo City Centrum's everyday financial convenience cluster."
    ],
    highlights: [
      "Palawan Express Pera Padala domestic and international remittances",
      "Trusted jewelry pawning, bills payment, and mobile e-loading",
      "Convenient Ground Floor access facing the central parking lot"
    ],
    visitNote: "Located at Unit BCC1 GF-08 on Building 1 Ground Floor beside Northmed.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Palawan Pawnshop Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Robinsons Supermarket": {
    hours: "8:00 AM – 8:00 PM",
    days: "Monday – Sunday",
    tagline: "Fresh produce, family groceries, and everyday wellness staples on Building 2 Ground Floor.",
    description: "Four-unit anchor grocery destination on Building 2 Ground Floor offering fresh produce, pantry staples, and household supplies.",
    story: [
      "Robinsons Supermarket anchors Building 2 Ground Floor right beside the main entrance of Bogo City Centrum. Spanning four wide units, the supermarket brings fresh meats, produce, pantry staples, and wellness-tagged groceries to Northern Cebu households.",
      "Shoppers enjoy direct access from the main entrance parking lanes, making weekly family grocery runs smooth and comfortable."
    ],
    highlights: [
      "Full-line fresh produce, meat, frozen goods, and pantry aisles",
      "Go Rewards loyalty program and regular supermarket promotions",
      "Direct frontage along the main entrance side of Building 2"
    ],
    visitNote: "Located at the front of Building 2 Ground Floor immediately beside the Main Entrance.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Robinsons Supermarket Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Sun Savings": {
    hours: "8:00 AM – 5:00 PM",
    days: "Monday – Friday",
    phone: "0994 033 1591",
    email: "mprebato@sunsavings.ph",
    facebook: "Sun Savings Bank Bogo",
    tagline: "Personalized community banking, savings accounts, and salary loans in Bogo City.",
    description: "Sun Savings Bank Bogo Branch-Lite Unit at Building 2 Ground Floor serving personal savings, salary loans, and business banking.",
    story: [
      "Sun Savings Bank brings approachable, Cebu-grown banking to Building 2 Ground Floor. Designed for teachers, employees, and local entrepreneurs, the branch-lite unit offers straightforward savings products and responsive loan assistance.",
      "Its ground-floor location beside the Building 2 central stairwell makes quick banking visits effortless."
    ],
    highlights: [
      "Personal savings accounts, time deposits, and salary loan programs",
      "Friendly local banking specialists serving Northern Cebu",
      "Ground-floor convenience next to Building 2 CR & Stairs"
    ],
    visitNote: "Located at Unit BCC2 GF-06 on Building 2 Ground Floor near the first stairwell.",
    photo: "./images/news-sunsavings.jpg",
    mapsQuery: "Sun Savings Bank Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Katipunan Bank": {
    hours: "8:30 AM – 4:30 PM",
    days: "Monday – Friday",
    phone: "0949 884 5080",
    email: "kbcbogo@gmail.com",
    facebook: "Katipunan Banking Corporation",
    website: "https://www.katipunanbank.com",
    tagline: "Katipunan Banking Corporation — dependable community banking and SME financing in Northern Cebu.",
    description: "Katipunan Banking Corporation Bogo branch at Building 1 2nd Floor offering deposits, SME loans, and financial services.",
    story: [
      "Katipunan Banking Corporation (headquartered in Dipolog City with its Visayas Area Office in Cebu City) brings accessible community banking and business financing to Building 1 Second Floor at Bogo City Centrum.",
      "Located right beside Proweaver near the Building 1 central staircase, clients enjoy responsive account services, SME loans, and spacious parking downstairs."
    ],
    highlights: [
      "Deposit accounts, microfinance, and SME business lending",
      "Direct branch assistance at Bogo City Centrum",
      "Convenient Building 1 Second Floor location beside Proweaver"
    ],
    visitNote: "Located at Unit BCC1 SF-08 on Building 1 Second Floor right beside Proweaver.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Katipunan Bank Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "The Studio": {
    hours: "9:00 AM – 6:00 PM",
    days: "Monday – Sunday",
    phone: "0920 441 7517",
    email: "bogocity.centrum@gmail.com",
    facebook: "The Studio Bogo",
    tagline: "Dedicated creative, portrait, and production studio on Building 2 2nd Floor.",
    description: "The Studio occupies the end unit on Building 2 2nd Floor at Bogo City Centrum, offering a modern creative and studio space in Northern Cebu.",
    story: [
      "Located at the quiet end unit of Building 2 Second Floor right beside the rear stairwell, The Studio brings a dedicated creative and photography workspace to Bogo City Centrum.",
      "With convenient central parking downstairs and a calm upstairs atmosphere, clients and creatives can book sessions comfortably without leaving Northern Cebu."
    ],
    highlights: [
      "Private creative and portrait studio space on Building 2 2nd Floor",
      "Quiet end-unit location right beside Building 2 rear CR & Stairs",
      "Inquiries via Bogo City Centrum Admin (0920 441 7517) or bogocity.centrum@gmail.com"
    ],
    visitNote: "Located at Unit BCC2 SF-16 (last unit) on Building 2 Second Floor right beside the rear stairwell.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Bogo City Centrum Office": {
    hours: "9:00 AM – 6:00 PM",
    days: "Monday – Saturday",
    phone: "0920 441 7517",
    email: "bogocity.centrum@gmail.com",
    facebook: "Bogo City Centrum",
    tagline: "Official Building Administration and Commercial Leasing Desk of Bogo City Centrum.",
    description: "Bogo City Centrum Management & Leasing Office on Building 1 2nd Floor handling tenant support, administration, and commercial space inquiries.",
    story: [
      "The Bogo City Centrum Office serves as the on-site hub for Building Administration (Mariane Cañastra) and Commercial Leasing inquiries (Sherylou, +63 975 818 7101).",
      "Prospective brands can drop by to request official floor plans, tour available Ground and Second Floor units across Building 1 and Building 2, and coordinate lease applications."
    ],
    highlights: [
      "Building Admin: Mariane Cañastra (0920 441 7517)",
      "Commercial Leasing Desk: Sherylou (+63 975 818 7101)",
      "Official Email: bogocity.centrum@gmail.com"
    ],
    visitNote: "Located at Unit BCC1 SF-17 on Building 1 Second Floor beside P-Planet Play House and the rear stairwell.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Bogo City Centrum Taytayan Bogo City Cebu",
  },
  Proweaver: {
    hours: "24/7 Corporate Operations",
    days: "Monday – Sunday",
    website: "https://www.proweaver.com",
    tagline: "Cebu's premier custom web design, SEO, and digital BPO operations hub on Building 1 2nd Floor.",
    description: "Proweaver, Inc. Bogo branch on Building 1 2nd Floor delivering custom web design, digital marketing, and BPO careers in Northern Cebu.",
    story: [
      "Proweaver, Inc. (from 'Professional' and 'Weaver') is a leading Cebu-based web design, SEO, and digital BPO company serving small-to-medium businesses worldwide for over 20 years.",
      "From its three-unit hub on Building 1 Second Floor, Proweaver empowers Northern Cebu designers, developers, and digital marketers to build global careers close to home."
    ],
    highlights: [
      "Custom website design, WordPress, e-commerce, SEO, and graphic design",
      "Three-unit Northern Cebu digital BPO and web operations hub",
      "Steps away from 24/7 convenience at 7-Eleven and Taytayan Highway transit"
    ],
    visitNote: "Located on Building 1 Second Floor immediately to the right of the first CR & Stairs.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Proweaver Bogo City Centrum Taytayan Bogo City Cebu",
  },
  Asialink: {
    hours: "8:30 AM – 5:30 PM",
    days: "Monday – Saturday",
    phone: "0966 319 8519",
    email: "kevinsam.fiel@asialinkfinance.com.ph",
    facebook: "Kevis Sam Fiel",
    website: "https://www.asialinkfinance.com.ph",
    tagline: "Asialink Finance Corporation — fast, accessible business and vehicle financing in Northern Cebu.",
    description: "Asialink Finance office on Building 1 2nd Floor providing business financing, vehicle loans, and financial services for Northern Cebu.",
    story: [
      "Asialink Finance Corporation supports Northern Cebu entrepreneurs, OFW families, and vehicle owners with fast, accessible loan solutions from its office on Building 1 Second Floor.",
      "Its quiet, professional second-floor setting provides privacy and comfort for client consultations and loan processing."
    ],
    highlights: [
      "Auto, truck, business, and personal financing services",
      "Direct local representative support in Bogo City",
      "Easily reached via the Building 1 central staircase"
    ],
    visitNote: "Located at Unit BCC1 SF-10B on Building 1 Second Floor beside Nuat Thai and LCTC Foundation.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "Asialink Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "AI Dental Clinic": {
    hours: "9:00 AM – 6:00 PM",
    days: "Monday – Saturday",
    phone: "0917 773 3313",
    facebook: "AI DENTAL",
    tagline: "Modern dental checkups, preventive care, and smile treatments at Bogo City Centrum.",
    description: "AI Dental Clinic on Building 1 2nd Floor offering general dentistry, oral prophylaxis, orthodontics, and family dental care.",
    story: [
      "AI Dental Clinic provides gentle, modern dental care in a clean second-floor clinic at Building 1. Serving families, students, and working professionals across Bogo City, the clinic offers routine checkups, cleanings, restorations, and cosmetic treatments.",
      "Located right between Proweaver and AFPSLAI, patients enjoy a calm upstairs clinic environment with full Centrum parking downstairs."
    ],
    highlights: [
      "Routine oral exams, prophylaxis, tooth fillings, and extractions",
      "Orthodontic consultations and restorative dental care",
      "Book appointments directly via 0917 773 3313 or AI DENTAL on Facebook"
    ],
    visitNote: "Located at Unit BCC1 SF-08 on Building 1 Second Floor beside Proweaver and AFPSLAI.",
    photo: "./images/centrum-day-facade.jpg",
    mapsQuery: "AI Dental Clinic Bogo City Centrum Taytayan Bogo City Cebu",
  },
  AFPSLAI: {
    hours: "8:00 AM – 5:00 PM",
    days: "Monday – Friday",
    tagline: "Dedicated savings and loan services for uniformed personnel and their families.",
    description: "Armed Forces and Police Savings & Loan Association satellite office on Building 1 2nd Floor serving members across Northern Cebu.",
    story: [
      "AFPSLAI's Bogo City Centrum satellite office brings convenient member services closer to active and retired uniformed personnel and their beneficiaries across Northern Cebu.",
      "Members can handle savings inquiries, loan applications, and account updates right in town without traveling south to Cebu City."
    ],
    highlights: [
      "Official AFPSLAI member savings and loan assistance",
      "Convenient Northern Cebu satellite location inside Building 1",
      "Accessible central parking and shaded building walkways"
    ],
    visitNote: "Located at Unit BCC1 SF-09 on Building 1 Second Floor between AI Dental Clinic and Nuat Thai.",
    photo: "./images/news-afpslai.jpg",
    mapsQuery: "AFPSLAI Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "Nuat Thai": {
    hours: "12:00 PM – 12:00 AM",
    days: "Monday – Sunday",
    phone: "0967 189 8713",
    email: "nuathaibogocitycentrum@gmail.com",
    facebook: "NUAT THAI Bogo Centrum",
    tagline: "Restorative Thai massage, foot reflexology, and aromatherapy wellness studio.",
    description: "Relaxing foot and body massage wellness studio on Building 1 2nd Floor offering traditional Thai massage and aromatherapy.",
    story: [
      "Nuat Thai Foot & Body Massage brings signature Thai relaxation and therapeutic bodywork to Building 1 Second Floor. Open from noon until midnight daily, it is the ideal place to unwind after work, errands, or long drives along the northern highway.",
      "Trained therapists deliver soothing foot reflexology, traditional dry Thai massage, and warm aromatherapy oil sessions in a tranquil atmosphere."
    ],
    highlights: [
      "Traditional Thai body massage, Swedish, and aromatherapy oil sessions",
      "Foot reflexology, back massage, and ventosa wellness treatments",
      "Open daily until 12:00 AM — book via 0967 189 8713"
    ],
    visitNote: "Located at Unit BCC1 SF-10 on Building 1 Second Floor beside AFPSLAI and Asialink.",
    photo: "./images/promo-lifestyle.jpg",
    mapsQuery: "Nuat Thai Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "LCTC Foundation, Inc.": {
    hours: "8:00 AM – 5:00 PM",
    days: "Monday – Friday",
    tagline: "Community empowerment, educational outreach, and social programs in Northern Cebu.",
    description: "Community and educational foundation office located on Building 1 2nd Floor serving Northern Cebu outreach and programs.",
    story: [
      "LCTC Foundation, Inc. operates its community and educational outreach office on Building 1 Second Floor, coordinating scholarships, youth initiatives, and local civic programs across Bogo City and nearby municipalities.",
      "Its accessible location inside Bogo City Centrum makes it easy for scholars, partners, and community members to visit."
    ],
    highlights: [
      "Community development and educational scholarship coordination",
      "Accessible second-floor office in Building 1",
      "Close to public transit along Taytayan Highway"
    ],
    visitNote: "Located at Unit BCC1 SF-11 on Building 1 Second Floor beside Asialink and P-Planet Play House.",
    photo: "./images/news-lctc.jpg",
    mapsQuery: "LCTC Foundation Bogo City Centrum Taytayan Bogo City Cebu",
  },
  "P-Planet Play House": {
    hours: "10:00 AM – 7:00 PM",
    days: "Monday – Sunday",
    phone: "0917 659 4440",
    email: "playplanetbogo@gmail.com",
    facebook: "Play Planet Indoor Playground",
    tagline: "Air-conditioned indoor playground for playdates and family bonding at Bogo City Centrum.",
    description: "P-Planet Play House on Building 1 2nd Floor provides a safe, vibrant indoor playground for children and families in Northern Cebu.",
    story: [
      "P-Planet Play House turns Bogo City Centrum into a joyful weekend and after-school destination for families. Located on Building 1 Second Floor right above LandBank, this indoor play house gives kids a clean, air-conditioned space to climb, explore, and play safely.",
      "Parents can relax while children enjoy active play, or pair a visit with shopping at MR.DIY and Robinsons Supermarket."
    ],
    highlights: [
      "Safe, air-conditioned indoor playground designed for young children",
      "Great for weekend family visits and children's celebrations",
      "Inquiries and bookings via 0917 659 4440 or Play Planet Indoor Playground"
    ],
    visitNote: "Located on Building 1 Second Floor above LandBank, right next to LCTC Foundation.",
    photo: "./images/promo-community.jpg",
    mapsQuery: "Play Planet Indoor Playground Bogo City Centrum Taytayan Bogo City Cebu",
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

  // (2026-07-13) Added context-aware inquiry modal state submitting to bogocity.centrum@gmail.com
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
      const response = await fetch("https://formsubmit.co/ajax/bogocity.centrum@gmail.com", {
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
      window.location.href = `mailto:bogocity.centrum@gmail.com?subject=${encodeURIComponent(`Bogo City Centrum — ${inquiryModal.subject}`)}&body=${encodeURIComponent(mailtoBody)}`;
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
              {/* (2026-07-13) Scaled Lifestyle Mall of the North to 90% size, was 100% */}
              <h1>
                BOGO CITY CENTRUM<br />
                <span className="hero-subhead">
                  <span className="hero-accent">The Lifestyle Mall</span><br />
                  of the North
                </span>
              </h1>
              <p className="hero-subtitle">
                A growing destination for shopping, healthcare, banking, and everyday essentials in Northern Cebu.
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
                              const shortLabel =
                                lot.brand === "Bogo City Centrum Office"
                                  ? "Centrum"
                                  : lot.brand === "Katipunan Bank"
                                    ? "Katipunan"
                                    : lot.brand === "AI Dental Clinic"
                                      ? "AI Dental"
                                      : lot.brand === "P-Planet Play House"
                                        ? "Play Planet"
                                        : lot.brand === "LCTC Foundation, Inc."
                                          ? "LCTC"
                                          : lot.brand;
                              const shortCode = lot.id.replace(/^BCC\d\s+/, "");
                              return (
                                <button
                                  key={lot.id}
                                  type="button"
                                  style={{ gridColumn: `span ${lot.units}` }}
                                  data-units={lot.units}
                                  className={`unit-tile ${lot.status} ${lot.status === "reserved" && lot.tone === "amber" ? "tile-reserved-yellow" : ""} ${activeStoreLot?.id === lot.id ? "focused" : ""} ${isVacantSelected ? "vacant-picked" : ""}`}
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
                              const shortLabel =
                                lot.brand === "Palawan Pawnshop"
                                  ? "Palawan"
                                  : lot.brand === "Celebrity Optical"
                                    ? "Celebrity"
                                    : lot.brand === "Northmed Clinic"
                                      ? "Northmed"
                                      : lot.brand === "Northmed Renal Dialysis Center"
                                        ? "Northmed Dialysis"
                                        : lot.brand;
                              const shortCode = lot.id.replace(/^BCC\d\s+/, "");
                              return (
                                <button
                                  key={lot.id}
                                  type="button"
                                  style={{ gridColumn: `span ${lot.units}` }}
                                  data-units={lot.units}
                                  className={`unit-tile ${lot.status} ${lot.status === "reserved" && lot.tone === "amber" ? "tile-reserved-yellow" : ""} ${activeStoreLot?.id === lot.id ? "focused" : ""} ${isVacantSelected ? "vacant-picked" : ""}`}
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

                        {/* (2026-07-13) Aligned parking bays & road gap to 19-col grid (6+1+5+1+6) */}
                        <div className="parking-asphalt-body">
                          <div className="parking-bay-grid-13">
                            <div className="parking-bay-group" style={{ gridColumn: "span 6" }}>
                              {Array.from({ length: 21 }).map((_, i) => <i key={i} />)}
                            </div>
                            <div className="parking-road-gap" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="parking-bay-group" style={{ gridColumn: "span 5" }}>
                              {Array.from({ length: 17 }).map((_, i) => <i key={i} />)}
                            </div>
                            <div className="parking-road-gap" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="parking-bay-group" style={{ gridColumn: "span 6" }}>
                              {Array.from({ length: 20 }).map((_, i) => <i key={i} />)}
                            </div>
                          </div>

                          <div className="median-grid-12">
                            <div className="plant-island" style={{ gridColumn: "span 6" }} aria-hidden="true" />
                            <div className="road-cutout" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="plant-island" style={{ gridColumn: "span 5" }} aria-hidden="true" />
                            <div className="road-cutout" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="plant-island" style={{ gridColumn: "span 6" }} aria-hidden="true" />
                          </div>

                          <div className="parking-bay-grid-13">
                            <div className="parking-bay-group" style={{ gridColumn: "span 6" }}>
                              {Array.from({ length: 21 }).map((_, i) => <i key={i} />)}
                            </div>
                            <div className="parking-road-gap" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="parking-bay-group" style={{ gridColumn: "span 5" }}>
                              {Array.from({ length: 17 }).map((_, i) => <i key={i} />)}
                            </div>
                            <div className="parking-road-gap" style={{ gridColumn: "span 1" }} aria-hidden="true" />
                            <div className="parking-bay-group" style={{ gridColumn: "span 6" }}>
                              {Array.from({ length: 20 }).map((_, i) => <i key={i} />)}
                            </div>
                          </div>
                        </div>
                      </div>

                      {(floor === "All Floors" || floor === "Ground Floor") && (() => {
                        const b2GfLots = getWingFloorLots("Building 2", "Ground Floor");
                        return (
                        <div className="wing-floor-block wing-b-1f">
                          <div className="wing-floor-head">
                            <strong>BUILDING 2 · 1ST FLOOR (GROUND)</strong>
                            <span>Main Entrance Side · Fully Occupied / Reserved</span>
                          </div>
                          {/* (2026-07-13) 18fr track aligns Col 7 CR & Col 18 CR under LandBank 4th unit */}
                          <div className="unit-grid-12 unit-grid-uniform" style={{ gridTemplateColumns: "5fr 1fr 1fr 2.222fr 7.778fr 1fr" }}>
                            {b2GfLots.map(lot => {
                              const isVacantSelected = selectedVacantIds.includes(lot.id);
                              if (lot.isUtility) {
                                return (
                                  <div key={lot.id} className="unit-tile unit-utility">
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
                                  data-units={lot.units}
                                  className={`unit-tile ${lot.status} ${lot.status === "reserved" && lot.tone === "amber" ? "tile-reserved-yellow" : ""} ${activeStoreLot?.id === lot.id ? "focused" : ""} ${isVacantSelected ? "vacant-picked" : ""}`}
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
                        return (
                        <div className="wing-floor-block wing-b-2f">
                          <div className="wing-floor-head">
                            <strong>BUILDING 2 · 2ND FLOOR</strong>
                            <span>14 Units Open · Click 1 or Multiple Units to Lease</span>
                          </div>
                          {/* (2026-07-13) Wider right-wing tiles & Col 18 CR aligned under Centrum Office */}
                          <div className="unit-grid-12 unit-grid-uniform" style={{ gridTemplateColumns: "repeat(6, 1fr) 1fr repeat(9, 1.111fr) 1fr" }}>
                            {b2SfLots.map(lot => {
                              const isVacantSelected = selectedVacantIds.includes(lot.id);
                              if (lot.isUtility) {
                                return (
                                  <div key={lot.id} className="unit-tile unit-utility">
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
                                  data-units={lot.units}
                                  className={`unit-tile ${lot.status} ${lot.status === "reserved" && lot.tone === "amber" ? "tile-reserved-yellow" : ""} ${activeStoreLot?.id === lot.id ? "focused" : ""} ${isVacantSelected ? "vacant-picked" : ""}`}
                                  onClick={() => chooseLot(lot)}
                                >
                                  {isVacantSelected && <span className="picked-check"><Check size={11} /></span>}
                                  {lot.logo ? (
                                    <>
                                      <img className="unit-logo-img" src={lot.logo} alt={lot.brand} />
                                      <span className="unit-sub">{lot.brand}</span>
                                    </>
                                  ) : (
                                    <>
                                      <strong className="vacant-title">{isVacantSelected ? "Selected" : "Vacant"}</strong>
                                      <span className="vacant-id">{shortCode}</span>
                                      <span className="vacant-area">{lot.area.toFixed(2)} sqm</span>
                                    </>
                                  )}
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
                        "Direct Message to bogocity.centrum@gmail.com",
                        "Hello Bogo City Centrum Team,\n\nI have a question regarding leasing and business spaces at Bogo City Centrum."
                      )
                    }
                  >
                    <div className="contact-icon"><Mail size={18} /></div>
                    <div className="contact-detail-body">
                      <span className="contact-role-tag">Send a Direct Message</span>
                      <strong>bogocity.centrum@gmail.com</strong>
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
                  "Direct Message to bogocity.centrum@gmail.com",
                  "Hello Bogo City Centrum Team,\n\nI would like to inquire about commercial leasing at Bogo City Centrum."
                )
              }
            >
              <Mail size={14} /> bogocity.centrum@gmail.com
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

      {/* (2026-07-13) Full-screen tenant blog page overlay, replaced compact store modal */}
      {activeStoreLot && (() => {
        const profile = branchProfiles[activeStoreLot.brand] ?? {
          hours: "9:00 AM – 6:00 PM",
          days: "Monday – Sunday",
          tagline: `Discover ${activeStoreLot.brand} at Bogo City Centrum.`,
          description: `${activeStoreLot.brand} located at ${activeStoreLot.building}, ${activeStoreLot.floor === "Ground Floor" ? "1st Floor" : "2nd Floor"}, Bogo City Centrum.`,
          story: [
            `${activeStoreLot.brand} is part of Bogo City Centrum's growing retail and service community in Taytayan, Bogo City, Cebu.`,
          ],
          highlights: [
            `${activeStoreLot.category} serving Northern Cebu`,
            `Located at ${activeStoreLot.building}, ${activeStoreLot.floor === "Ground Floor" ? "Ground Floor" : "Second Floor"}`,
            "Convenient central parking directly in front of the building",
          ],
          visitNote: `Located at Unit ${activeStoreLot.id} inside Bogo City Centrum, Taytayan, Bogo City, Cebu.`,
          photo: "./images/centrum-day-facade.jpg",
          mapsQuery: `${activeStoreLot.brand} Bogo City Centrum Taytayan Bogo City Cebu`,
        };
        const floorPeers = leasableLots.filter(
          l =>
            l.status === "occupied" &&
            l.building === activeStoreLot.building &&
            l.floor === activeStoreLot.floor &&
            l.id !== activeStoreLot.id
        );
        return (
          <div className="tenant-page-overlay" role="dialog" aria-modal="true" aria-label={activeStoreLot.brand}>
            <div className="tenant-page-topbar">
              <div className="container tenant-topbar-inner">
                <button
                  type="button"
                  className="tenant-back-btn"
                  onClick={() => setActiveStoreLot(null)}
                >
                  <ArrowLeft size={16} /> Back to Bogo City Centrum
                </button>
                <span className="tenant-topbar-crumb">
                  {activeStoreLot.building} · {activeStoreLot.floor === "Ground Floor" ? "1st Floor" : "2nd Floor"} · Unit {activeStoreLot.id}
                </span>
                <button
                  type="button"
                  className="tenant-topbar-close"
                  aria-label="Close tenant page"
                  onClick={() => setActiveStoreLot(null)}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="tenant-page-scroll">
              <header className="tenant-page-hero">
                <img src={profile.photo} alt={`${activeStoreLot.brand} at Bogo City Centrum`} />
                <div className="tenant-hero-scrim" />
                <div className="container tenant-hero-inner">
                  <div className="tenant-hero-brand-row">
                    {activeStoreLot.logo ? (
                      <div className="tenant-hero-logo">
                        <img src={activeStoreLot.logo} alt={`${activeStoreLot.brand} logo`} />
                      </div>
                    ) : (
                      <div className="tenant-hero-logo tenant-hero-logo-fallback">
                        <Store size={26} />
                      </div>
                    )}
                    <div>
                      <span className="tenant-hero-pill">
                        {activeStoreLot.category} · {activeStoreLot.building}
                      </span>
                      <h1>{activeStoreLot.brand}</h1>
                      <p className="tenant-hero-tagline">{profile.tagline}</p>
                    </div>
                  </div>
                </div>
              </header>

              <main className="container tenant-page-grid">
                <article className="tenant-article-body">
                  <div className="tenant-article-meta">
                    <span><Clock size={14} /> {profile.hours}</span>
                    <span><MapPin size={14} /> Unit {activeStoreLot.id} ({activeStoreLot.units} {activeStoreLot.units === 1 ? "Unit" : "Units"})</span>
                    <span><Building2 size={14} /> {activeStoreLot.building} · {activeStoreLot.floor === "Ground Floor" ? "Ground Floor" : "2nd Floor"}</span>
                  </div>

                  <h2>About {activeStoreLot.brand}</h2>
                  {profile.story.map((para, idx) => (
                    <p key={idx} className="tenant-story-para">{para}</p>
                  ))}

                  <h3>What You&apos;ll Find Here</h3>
                  <ul className="tenant-highlights-list">
                    {profile.highlights.map((item, idx) => (
                      <li key={idx}>
                        <Check size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="tenant-visit-callout">
                    <h4>How to Find Us Inside Bogo City Centrum</h4>
                    <p>{profile.visitNote}</p>
                  </div>
                </article>

                <aside className="tenant-article-sidebar">
                  <div className="tenant-sidebar-card">
                    <h4>Branch Information</h4>
                    <div className="tenant-info-list">
                      <div className="tenant-info-row">
                        <Clock size={16} />
                        <div>
                          <strong>{profile.hours}</strong>
                          <span>{profile.days}</span>
                        </div>
                      </div>
                      <div className="tenant-info-row">
                        <MapPin size={16} />
                        <div>
                          <strong>Unit {activeStoreLot.id}</strong>
                          <span>{activeStoreLot.building} · {activeStoreLot.floor === "Ground Floor" ? "1st Floor" : "2nd Floor"}</span>
                        </div>
                      </div>
                      <div className="tenant-info-row">
                        <Store size={16} />
                        <div>
                          <strong>{activeStoreLot.units} {activeStoreLot.units === 1 ? "Commercial Unit" : "Commercial Units"}</strong>
                          <span>Approx. {activeStoreLot.area} sqm · {activeStoreLot.category}</span>
                        </div>
                      </div>
                      {/* (2026-07-13) Render official tenant phone, email & Facebook links on page */}
                      {profile.phone && (
                        <div className="tenant-info-row">
                          <Phone size={16} />
                          <div>
                            <strong>
                              <a className="tenant-contact-link" href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
                                {profile.phone}
                              </a>
                            </strong>
                            <span>{profile.landline ? `Landline: ${profile.landline}` : "Direct Contact Number"}</span>
                          </div>
                        </div>
                      )}
                      {profile.email && (
                        <div className="tenant-info-row">
                          <Mail size={16} />
                          <div>
                            <strong>
                              <a className="tenant-contact-link" href={`mailto:${profile.email}`}>
                                {profile.email}
                              </a>
                            </strong>
                            <span>Official Email</span>
                          </div>
                        </div>
                      )}
                      {profile.facebook && (
                        <div className="tenant-info-row">
                          <Globe size={16} />
                          <div>
                            <strong>
                              <a
                                className="tenant-contact-link"
                                href={`https://www.facebook.com/search/top?q=${encodeURIComponent(profile.facebook)}`}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {profile.facebook}
                              </a>
                            </strong>
                            <span>Facebook Page</span>
                          </div>
                        </div>
                      )}
                      {profile.website && (
                        <div className="tenant-info-row">
                          <ExternalLink size={16} />
                          <div>
                            <strong>
                              <a
                                className="tenant-contact-link"
                                href={profile.website}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {profile.website.replace(/^https?:\/\/(www\.)?/, "")}
                              </a>
                            </strong>
                            <span>Official Website</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="tenant-sidebar-actions">
                      <a
                        className="accent-button tenant-full-btn"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.mapsQuery)}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Get Directions on Google Maps <ExternalLink size={15} />
                      </a>
                      <button
                        type="button"
                        className="tenant-secondary-btn"
                        onClick={() => {
                          const brandName = activeStoreLot.brand;
                          setActiveStoreLot(null);
                          openInquiry(
                            `Inquiry Regarding ${brandName}`,
                            `${brandName} · ${activeStoreLot.building}`,
                            `Hello Bogo City Centrum Team,\n\nI am reaching out regarding ${brandName} (${activeStoreLot.building}, Unit ${activeStoreLot.id}) at Bogo City Centrum.`
                          );
                        }}
                      >
                        <Mail size={15} /> Contact Centrum Desk
                      </button>
                    </div>
                  </div>

                  {floorPeers.length > 0 && (
                    <div className="tenant-sidebar-card">
                      <h4>More on {activeStoreLot.building} · {activeStoreLot.floor === "Ground Floor" ? "1st Floor" : "2nd Floor"}</h4>
                      <div className="tenant-nearby-list">
                        {floorPeers.map(peer => (
                          <button
                            key={peer.id}
                            type="button"
                            className="tenant-nearby-btn"
                            onClick={() => setActiveStoreLot(peer)}
                          >
                            <div>
                              <strong>{peer.brand}</strong>
                              <span>{peer.category}</span>
                            </div>
                            <ArrowRight size={14} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </aside>
              </main>
            </div>
          </div>
        );
      })()}

      {/* (2026-07-13) Context-aware Contact & Leasing Inquiry Modal submitting to bogocity.centrum@gmail.com */}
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
                  Sends to bogocity.centrum@gmail.com · Call Leasing: +63 975 818 7101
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

      {/* (2026-07-13) Icon-only sticky bottom-right Messenger FAB, removed Message Us text */}
      <a
        href="https://m.me/bogocitycentrumph"
        target="_blank"
        rel="noreferrer"
        className="messenger-fab"
        title="Message Bogo City Centrum on Messenger"
        aria-label="Message Bogo City Centrum on Messenger"
      >
        <svg viewBox="0 0 28 28" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M14 2C7.25 2 2 6.95 2 13.63c0 3.5 1.43 6.52 3.77 8.61.2.18.32.43.33.7l.07 2.18c.02.69.74 1.14 1.37.86l2.43-1.07c.21-.09.44-.11.66-.05 1.07.29 2.21.45 3.37.45 6.75 0 12-4.95 12-11.63S20.75 2 14 2zm1.19 15.65-3.06-3.26-5.96 3.26 6.56-6.96 3.13 3.26 5.89-3.26-6.56 6.96z" />
        </svg>
      </a>

      {inquirySent && (
        <div className="toast" role="status">
          <Check size={16} /> Inquiry sent to bogocity.centrum@gmail.com — our team will reply shortly.
        </div>
      )}
    </div>
  );
}
