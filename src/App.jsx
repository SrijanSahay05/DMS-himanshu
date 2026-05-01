import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingCart, 
  KanbanSquare, 
  Calendar as CalendarIcon, 
  Bell, 
  Plus, 
  Search, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Play,
  Square,
  ChevronDown,
  Star,
  TrendingUp,
  Package,
  GripVertical,
  Loader2,
  UserCircle,
  Briefcase,
  X,
  CreditCard,
  Activity,
  MessageSquare,
  Building,
  ChevronRight,
  FileText,
  Box,
  Phone,
  Hash,
  Award,
  CalendarCheck,
  ArrowRight,
  ArrowLeft,
  Trash2,
  Truck,
  Filter,
  Eye,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  CalendarDays,
  Map,
  BarChart3,
  Users2,
  ClipboardCheck,
  Target,
  ArrowRightLeft,
  Zap,
  IndianRupee,
  UserPlus,
  PieChart,
  Camera,
  UploadCloud
} from 'lucide-react';

// --- MOCK DATA SEED (EXPANDED & ENRICHED) ---
const MOCK_USER = {
  name: "Atul Yadav",
  role: "Sales Executive (SE)",
  territory: "Delhi NCR",
  monthlySales: 1850000,
  monthlyTarget: 2000000,
  quarterlySales: 5100000,
  quarterlyTarget: 6000000
};

const MOCK_TEAM = [
  { id: 'se1', name: 'Atul Yadav', territory: 'Delhi NCR', sales: 2800000, target: 3000000, timeLogged: 24500, conversion: 25, status: 'Online', activeTasks: 5, ordersCount: 24, taskBreakdown: { counter: 45, influencer: 20, travel: 25, admin: 10 } },
  { id: 'se2', name: 'Rajesh Kumar', territory: 'Haryana Zone', sales: 1500000, target: 2000000, timeLogged: 18000, conversion: 18, status: 'Offline', activeTasks: 2, ordersCount: 12, taskBreakdown: { counter: 55, influencer: 10, travel: 30, admin: 5 } },
  { id: 'se3', name: 'Suresh Singh', territory: 'Punjab Area', sales: 900000, target: 1500000, timeLogged: 12000, conversion: 10, status: 'Online', activeTasks: 8, ordersCount: 7, taskBreakdown: { counter: 30, influencer: 40, travel: 20, admin: 10 } },
  { id: 'se4', name: 'Vikram Sharma', territory: 'UP West', sales: 2100000, target: 2500000, timeLogged: 21000, conversion: 22, status: 'Online', activeTasks: 4, ordersCount: 18, taskBreakdown: { counter: 40, influencer: 25, travel: 25, admin: 10 } },
  { id: 'se5', name: 'Anita Desai', territory: 'Chandigarh Central', sales: 3200000, target: 3000000, timeLogged: 26000, conversion: 32, status: 'Online', activeTasks: 6, ordersCount: 30, taskBreakdown: { counter: 50, influencer: 15, travel: 20, admin: 15 } },
  { id: 'se6', name: 'Rahul Verma', territory: 'Rajasthan North', sales: 850000, target: 1800000, timeLogged: 14000, conversion: 12, status: 'Offline', activeTasks: 1, ordersCount: 5, taskBreakdown: { counter: 20, influencer: 30, travel: 40, admin: 10 } }
];

const MOCK_APPROVALS = [
  { id: 'app1', seName: 'Rajesh Kumar', date: 'April 15, 2026', status: 'Pending', type: 'Daily Beat Plan', entities: 4 },
  { id: 'app2', seName: 'Suresh Singh', date: 'April 18, 2026', status: 'Pending', type: 'Daily Beat Plan', entities: 3 },
  { id: 'app3', seName: 'Vikram Sharma', date: 'April 20, 2026', status: 'Pending', type: 'Macro Monthly Plan', entities: 0 },
  { id: 'app4', seName: 'Rahul Verma', date: 'April 22, 2026', status: 'Pending', type: 'Daily Beat Plan', entities: 5 }
];

const MOCK_TASKS = [
  { id: 1, title: "Visit Sharma Builders", type: "Counter Visit", entity: "Sharma Builders", status: "pending", timeLogged: 5, isActive: false, notes: "Discuss quarter targets" },
  { id: 2, title: "Product Demo at Site 4", type: "Influencer Visit", entity: "Singh Contractors", status: "pending", timeLogged: 0, isActive: false, notes: "Showcase new TMT bars" },
  { id: 3, title: "Follow up on Order #1023", type: "Call", entity: "City Distributors", status: "completed", timeLogged: 1240, isActive: false, notes: "Order delayed, apologize and update" },
  { id: 4, title: "Collect Pending Dues", type: "Counter Visit", entity: "Balaji Traders", status: "pending", timeLogged: 0, isActive: false, notes: "Collect 1.45L pending cheque" },
  { id: 5, title: "Onboard New Architect", type: "Influencer Visit", entity: "Design Studio", status: "completed", timeLogged: 3600, isActive: false, notes: "Successfully registered on portal" }
];

const MOCK_RH_TASKS = [
  { id: 101, title: "Review Delhi Territories Pipeline", type: "Admin", entity: "Internal", status: "pending", timeLogged: 0, isActive: false },
  { id: 102, title: "Call Top 5 Key Accounts", type: "Sales", entity: "Multiple", status: "completed", timeLogged: 3600, isActive: false },
  { id: 103, title: "Approve Beat Plans for Next Week", type: "Admin", entity: "Internal", status: "pending", timeLogged: 0, isActive: false },
  { id: 104, title: "Site Visit: Metro Hospital", type: "Field", entity: "Metro Infra", status: "pending", timeLogged: 0, isActive: false }
];

const MOCK_LEADS = [
  { id: 101, title: "Wrong material delivered", location: "ABH-Chhattisgarh", tag: "HOT", priority: "P0", column: "inbox", type: "Support", estimatedValue: 0, assignedSE: "Atul Yadav", siteSize: "5000", workStature: "Standard / Mid-Range", futurePotential: "200", existingKamdhenuUsage: "TMT Bar 12mm", customerName: "Rajeev Singh", customerNumber: "9876543210", architectName: "Design Co", architectNumber: "8765432109", linkedDealer: "Sharma Builders" },
  { id: 102, title: "New Project Quote (Phase 2)", location: "Sector 42, Gurgaon", tag: "Sales", priority: "P1", column: "warm", type: "Sales", estimatedValue: 850000, assignedSE: "Rajesh Kumar", siteSize: "12000", workStature: "Premium / High-End", futurePotential: "1500", existingKamdhenuUsage: "None", customerName: "Anil Gupta", customerNumber: "7654321098", contractorName: "BuildIt Infra", contractorNumber: "6543210987", linkedDealer: "Apex Constructions" },
  { id: 103, title: "Material Testing Req", location: "Site B, Noida", tag: "HOT", priority: "P2", column: "hot", type: "Support", estimatedValue: 0, assignedSE: "Suresh Singh", siteSize: "8000", workStature: "Economy / Mass", futurePotential: "500", existingKamdhenuUsage: "Cement Grade A", purchaseManagerName: "Vikram", purchaseManagerNumber: "5432109876", linkedDealer: "BuildWell Materials" },
  { id: 104, title: "Referral from Dealer", location: "Main Market, Delhi", tag: "Warm", priority: "P3", column: "inbox", type: "Sales", estimatedValue: 150000, assignedSE: "Atul Yadav", siteSize: "3000", workStature: "Standard / Mid-Range", futurePotential: "300", existingKamdhenuUsage: "None", customerName: "Meera", customerNumber: "4321098765", linkedDealer: "Sharma Builders" },
  { id: 105, title: "High-rise construction inquiry", location: "Cyber City", tag: "HOT", priority: "P1", column: "hot", type: "Sales", estimatedValue: 2400000, assignedSE: "Anita Desai", siteSize: "45000", workStature: "Premium / High-End", futurePotential: "5000", existingKamdhenuUsage: "None", architectName: "Space Crafters", architectNumber: "3210987654", contractorName: "MegaBuild", contractorNumber: "2109876543" },
  { id: 106, title: "Quality issue with last batch", location: "Industrial Area Phase 1", tag: "Warm", priority: "P0", column: "warm", type: "Support", estimatedValue: 0, assignedSE: "Vikram Sharma", siteSize: "20000", workStature: "Standard / Mid-Range", futurePotential: "1000", existingKamdhenuUsage: "TMT Bar 8mm", customerName: "Sanjay", customerNumber: "1098765432", linkedDealer: "Metro Hardware" },
  { id: 107, title: "Govt. School Tender", location: "Panipat Central", tag: "Cold", priority: "P2", column: "cold", type: "Sales", estimatedValue: 4500000, assignedSE: "Rahul Verma", siteSize: "15000", workStature: "Standard / Mid-Range", futurePotential: "2000", existingKamdhenuUsage: "None", purchaseManagerName: "Govt Procurement", purchaseManagerNumber: "0987654321" },
  { id: 108, title: "Retail Expansion Setup", location: "South Delhi", tag: "Warm", priority: "P2", column: "warm", type: "Sales", estimatedValue: 300000, assignedSE: "Atul Yadav", siteSize: "2000", workStature: "Premium / High-End", futurePotential: "150", existingKamdhenuUsage: "None", customerName: "Boutique Owner", customerNumber: "9876501234" },
  { id: 109, title: "Kamdhenu exclusivity pitch", location: "Faridabad North", tag: "Closed", priority: "P1", column: "closed", type: "Sales", estimatedValue: 1200000, assignedSE: "Rajesh Kumar", outcome: "Won - Order Placed", siteSize: "10000", workStature: "Standard / Mid-Range", futurePotential: "800", existingKamdhenuUsage: "Local brand", contractorName: "Rahul", contractorNumber: "8765401234", linkedDealer: "Orion Traders" },
  { id: 110, title: "Payment dispute resolution", location: "Chandigarh", tag: "Closed", priority: "P0", column: "closed", type: "Support", estimatedValue: 0, assignedSE: "Anita Desai", outcome: "Resolved (Support)", siteSize: "0", workStature: "Economy / Mass", futurePotential: "0", existingKamdhenuUsage: "All", purchaseManagerName: "Finance Head", purchaseManagerNumber: "7654301234", linkedDealer: "Balaji Traders" }
];

const MOCK_DEALERS = [
  { 
    id: 1, name: "Sharma Builders", region: "Delhi NCR", city: "Delhi", type: "Dealer", isAuthorized: true, isExclusive: true, tier: "Top", ytdRevenue: 2800000, target: 3000000, activeOrders: 2,
    legalId: "GST07AAAAA0000A1Z5", address: "42 Building Sector, Delhi", hierarchy: { se: "Atul Yadav", asm: "Rajesh Kumar", rsm: "Amit Singh" }, primaryDistributor: "City Distributors", onboardedDate: "2023-01-15", liveDays: 1200, creditScore: 780, totalRevenue: 8500000, billLots: 42,
    inventory: [{ sku: "CEM-A-50", qty: 450 }, { sku: "STL-TMT-12", qty: 120 }], lastInventoryUpdate: "2026-04-29",
    complaints: [{ id: "C-1", text: "Late delivery on order #1002", status: "Resolved", satisfaction: 80 }], sitesProvided: 12, leadConversion: 25, linkedInfluencers: ["Ramesh Kumar"], persona: "High volume buyer. Aggressive negotiator. Prefers WhatsApp communication.",
    pendingCollection: 145000, salesHistory: [{ label: 'Oct', value: 300000 }, { label: 'Nov', value: 450000 }, { label: 'Dec', value: 250000 }, { label: 'Jan', value: 600000 }, { label: 'Feb', value: 400000 }, { label: 'Mar', value: 800000 }]
  },
  { 
    id: 2, name: "Apex Constructions", region: "Haryana Zone", city: "Gurgaon", type: "Distributor", isAuthorized: true, isExclusive: false, tier: "Active", ytdRevenue: 1400000, target: 1500000, activeOrders: 0,
    legalId: "GST06BBBBB0000B1Z5", address: "Sector 14, Gurgaon", hierarchy: { se: "Rajesh Kumar", asm: "Amit Singh", rsm: "N/A" }, primaryDistributor: "Direct", onboardedDate: "2024-05-10", liveDays: 720, creditScore: 650, totalRevenue: 3000000, billLots: 15,
    inventory: [], lastInventoryUpdate: null,
    complaints: [], sitesProvided: 5, leadConversion: 40, linkedInfluencers: ["Singh Contractors"], persona: "Focuses on premium products. Needs constant technical support.",
    pendingCollection: 22000, salesHistory: [{ label: 'Oct', value: 150000 }, { label: 'Nov', value: 200000 }, { label: 'Dec', value: 100000 }, { label: 'Jan', value: 250000 }, { label: 'Feb', value: 300000 }, { label: 'Mar', value: 400000 }]
  },
  { 
    id: 3, name: "BuildWell Materials", region: "Delhi NCR", city: "Noida", type: "Dealer", isAuthorized: false, isExclusive: false, tier: "Non-Active", ytdRevenue: 400000, target: 1000000, activeOrders: 0,
    legalId: "Pending", address: "Plot 22, Ind Area, Noida", hierarchy: { se: "Suresh Singh", asm: "Rajesh Kumar", rsm: "Amit Singh" }, primaryDistributor: "Apex Constructions", onboardedDate: "2025-11-20", liveDays: 160, creditScore: 0, totalRevenue: 400000, billLots: 2,
    inventory: [], lastInventoryUpdate: null,
    complaints: [], sitesProvided: 1, leadConversion: 0, linkedInfluencers: [], persona: "New prospect. Has credit issues, proceed with caution.",
    pendingCollection: 5000, salesHistory: [{ label: 'Oct', value: 0 }, { label: 'Nov', value: 50000 }, { label: 'Dec', value: 80000 }, { label: 'Jan', value: 120000 }, { label: 'Feb', value: 100000 }, { label: 'Mar', value: 50000 }]
  },
  { 
    id: 4, name: "Orion Traders", region: "Haryana Zone", city: "Faridabad", type: "Dealer", isAuthorized: true, isExclusive: false, tier: "Active", ytdRevenue: 900000, target: 1200000, activeOrders: 1,
    legalId: "GST08CCCCC0000C1Z5", address: "Phase 1, Industrial Area, Faridabad", hierarchy: { se: "Atul Yadav", asm: "Rajesh Kumar", rsm: "Amit Singh" }, primaryDistributor: null, onboardedDate: "2025-01-05", liveDays: 480, creditScore: 610, totalRevenue: 1500000, billLots: 8,
    inventory: [{ sku: "CEM-A-50", qty: 100 }], lastInventoryUpdate: "2026-04-25",
    complaints: [], sitesProvided: 3, leadConversion: 10, linkedInfluencers: [], persona: "Reliable, but lacks a mapped distributor for direct routing.",
    pendingCollection: 0, salesHistory: [{ label: 'Oct', value: 100000 }, { label: 'Nov', value: 120000 }, { label: 'Dec', value: 150000 }, { label: 'Jan', value: 180000 }, { label: 'Feb', value: 150000 }, { label: 'Mar', value: 200000 }]
  },
  { 
    id: 5, name: "Metro Hardware", region: "UP West", city: "Meerut", type: "Distributor", isAuthorized: true, isExclusive: true, tier: "Top", ytdRevenue: 4300000, target: 4500000, activeOrders: 4,
    legalId: "GST09DDDDD0000D1Z5", address: "Transport Nagar, Meerut", hierarchy: { se: "Vikram Sharma", asm: "Rajesh Kumar", rsm: "Amit Singh" }, primaryDistributor: "Direct", onboardedDate: "2021-08-12", liveDays: 1700, creditScore: 820, totalRevenue: 14500000, billLots: 90,
    inventory: [{ sku: "STL-TMT-12", qty: 500 }, { sku: "BLK-AER-01", qty: 250 }], lastInventoryUpdate: "2026-04-30",
    complaints: [], sitesProvided: 25, leadConversion: 45, linkedInfluencers: ["Elite Planners", "Rana Builds"], persona: "Key regional player. Focus heavily on bulk TMT orders.",
    pendingCollection: 350000, salesHistory: [{ label: 'Oct', value: 600000 }, { label: 'Nov', value: 750000 }, { label: 'Dec', value: 500000 }, { label: 'Jan', value: 800000 }, { label: 'Feb', value: 700000 }, { label: 'Mar', value: 950000 }]
  },
  { 
    id: 6, name: "Global Traders", region: "Delhi NCR", city: "Delhi", type: "Dealer", isAuthorized: true, isExclusive: false, tier: "Slow", ytdRevenue: 750000, target: 1190000, activeOrders: 0,
    legalId: "GST07EEEEE0000E1Z5", address: "Lajpat Nagar, Delhi", hierarchy: { se: "Atul Yadav", asm: "Rajesh Kumar", rsm: "Amit Singh" }, primaryDistributor: "Metro Hardware", onboardedDate: "2024-02-20", liveDays: 800, creditScore: 540, totalRevenue: 1900000, billLots: 12,
    inventory: [{ sku: "WPF-AGT-05", qty: 40 }], lastInventoryUpdate: "2026-04-15",
    complaints: [{ id: "C-2", text: "Pricing dispute on last invoice", status: "Pending", satisfaction: 0 }], sitesProvided: 1, leadConversion: 0, linkedInfluencers: [], persona: "Price sensitive. Drops volume if competitors offer steep discounts.",
    pendingCollection: 85000, salesHistory: [{ label: 'Oct', value: 120000 }, { label: 'Nov', value: 100000 }, { label: 'Dec', value: 90000 }, { label: 'Jan', value: 150000 }, { label: 'Feb', value: 110000 }, { label: 'Mar', value: 180000 }]
  },
  { 
    id: 7, name: "Balaji Traders", region: "Chandigarh Central", city: "Chandigarh", type: "Distributor", isAuthorized: true, isExclusive: true, tier: "Top", ytdRevenue: 6800000, target: 7000000, activeOrders: 3,
    legalId: "GST04FFFFF0000F1Z5", address: "Industrial Area Phase 2, Chandigarh", hierarchy: { se: "Anita Desai", asm: "Ravi Teja", rsm: "Amit Singh" }, primaryDistributor: "Direct", onboardedDate: "2020-11-05", liveDays: 2000, creditScore: 850, totalRevenue: 22000000, billLots: 120,
    inventory: [{ sku: "CEM-A-50", qty: 1200 }, { sku: "STL-TMT-12", qty: 800 }], lastInventoryUpdate: "2026-04-30",
    complaints: [], sitesProvided: 40, leadConversion: 50, linkedInfluencers: ["Design Studio"], persona: "Flawless credit. Highest volume mover in Punjab/Chandigarh region.",
    pendingCollection: 0, salesHistory: [{ label: 'Oct', value: 900000 }, { label: 'Nov', value: 1100000 }, { label: 'Dec', value: 1000000 }, { label: 'Jan', value: 1300000 }, { label: 'Feb', value: 1200000 }, { label: 'Mar', value: 1300000 }]
  }
];

const MOCK_INFLUENCERS = [
  { id: 101, name: "Ramesh Kumar", category: "Architect", region: "Delhi NCR", city: "Delhi", linkedDealer: "Sharma Builders", linkedDealerId: "GST07AAAAA0000A1Z5", mappedSE: "Atul Yadav", phoneNumber: "+91 9876543210", ccrlNumber: "CCRL-ARCH-101", lastActivityDate: "2026-04-10", totalSitesGiven: 45, conversionRate: 15, revenue: 550000, rewardsAccrued: 12000, rewardsRedeemed: 10000 },
  { id: 102, name: "Singh Contractors", category: "Contractor", region: "Haryana Zone", city: "Gurgaon", linkedDealer: "Apex Constructions", linkedDealerId: "GST06BBBBB0000B1Z5", mappedSE: "Rajesh Kumar", phoneNumber: "+91 8765432109", ccrlNumber: "CCRL-CONT-205", lastActivityDate: "2025-11-20", totalSitesGiven: 12, conversionRate: 0, revenue: 0, rewardsAccrued: 0, rewardsRedeemed: 0 },
  { id: 103, name: "Elite Planners", category: "Architect", region: "Delhi NCR", city: "Noida", linkedDealer: "BuildWell Materials", linkedDealerId: "Pending", mappedSE: "Suresh Singh", phoneNumber: "+91 7654321098", ccrlNumber: "CCRL-ARCH-302", lastActivityDate: "2026-03-15", totalSitesGiven: 50, conversionRate: 22, revenue: 890000, rewardsAccrued: 25000, rewardsRedeemed: 5000 },
  { id: 104, name: "Manoj Masons", category: "Mason", region: "Delhi NCR", city: "Delhi", linkedDealer: "Sharma Builders", linkedDealerId: "GST07AAAAA0000A1Z5", mappedSE: "Atul Yadav", phoneNumber: "+91 6543210987", ccrlNumber: "CCRL-MAS-404", lastActivityDate: "2026-04-28", totalSitesGiven: 8, conversionRate: 50, revenue: 120000, rewardsAccrued: 2000, rewardsRedeemed: 2000 },
  { id: 105, name: "QuickFix Plumbing", category: "Plumber", region: "Haryana Zone", city: "Gurgaon", linkedDealer: "Apex Constructions", linkedDealerId: "GST06BBBBB0000B1Z5", mappedSE: "Rajesh Kumar", phoneNumber: "+91 5432109876", ccrlNumber: "CCRL-PLU-505", lastActivityDate: "2025-08-10", totalSitesGiven: 0, conversionRate: 0, revenue: 0, rewardsAccrued: 0, rewardsRedeemed: 0 },
  { id: 106, name: "Design Studio (Aditya)", category: "Architect", region: "Chandigarh Central", city: "Chandigarh", linkedDealer: "Balaji Traders", linkedDealerId: "GST04FFFFF0000F1Z5", mappedSE: "Anita Desai", phoneNumber: "+91 4321098765", ccrlNumber: "CCRL-ARCH-606", lastActivityDate: "2026-04-25", totalSitesGiven: 80, conversionRate: 35, revenue: 2500000, rewardsAccrued: 45000, rewardsRedeemed: 20000 },
  { id: 107, name: "Rana Builds", category: "Contractor", region: "UP West", city: "Meerut", linkedDealer: "Metro Hardware", linkedDealerId: "GST09DDDDD0000D1Z5", mappedSE: "Vikram Sharma", phoneNumber: "+91 3210987654", ccrlNumber: "CCRL-CONT-707", lastActivityDate: "2026-04-20", totalSitesGiven: 30, conversionRate: 20, revenue: 800000, rewardsAccrued: 15000, rewardsRedeemed: 5000 },
  { id: 108, name: "Yadav Pipe Works", category: "Plumber", region: "Delhi NCR", city: "Delhi", linkedDealer: "Global Traders", linkedDealerId: "GST07EEEEE0000E1Z5", mappedSE: "Atul Yadav", phoneNumber: "+91 2109876543", ccrlNumber: "CCRL-PLU-808", lastActivityDate: "2026-02-15", totalSitesGiven: 5, conversionRate: 10, revenue: 25000, rewardsAccrued: 500, rewardsRedeemed: 0 },
];

const MOCK_PRODUCTS = [
  { sku: "CEM-A-50", name: "Premium Cement Grade A (50kg)", price: 450, minPrice: 420 },
  { sku: "CEM-B-50", name: "Standard Cement Grade B (50kg)", price: 380, minPrice: 350 },
  { sku: "STL-TMT-12", name: "Steel TMT Bar 12mm (Bundle)", price: 6500, minPrice: 6200 },
  { sku: "STL-TMT-08", name: "Steel TMT Bar 8mm (Bundle)", price: 4200, minPrice: 4000 },
  { sku: "WPF-AGT-05", name: "Waterproofing Agent 5L", price: 1200, minPrice: 1000 },
  { sku: "WPF-WHT-01", name: "White Cement 1kg", price: 80, minPrice: 65 },
  { sku: "BLK-AER-01", name: "AAC Blocks (Pallet)", price: 3200, minPrice: 2900 },
  { sku: "PTY-WLL-20", name: "Wall Putty 20kg", price: 650, minPrice: 580 }
];

const MOCK_ORDERS = [
  { 
    id: "ORD-2026-9921", entityName: "Sharma Builders", date: "2026-04-29T10:00:00", value: 45000, status: "In Transit", 
    items: [{ sku: "CEM-A-50", name: "Premium Cement Grade A (50kg)", qty: 100, price: 450 }], 
    history: { punched: "2026-04-29T10:00:00", processing: "2026-04-29T12:00:00", dispatched: "2026-04-30T09:00:00", transit: "2026-04-30T14:00:00" }, 
    isDelayed: false, assignedSE: "Atul Yadav"
  },
  { 
    id: "ORD-2026-9810", entityName: "Apex Constructions", date: "2026-04-25T14:30:00", value: 130000, status: "Processing", 
    items: [{ sku: "STL-TMT-12", name: "Steel TMT Bar 12mm (Bundle)", qty: 20, price: 6500 }], 
    history: { punched: "2026-04-25T14:30:00", processing: "2026-04-26T10:00:00" }, 
    isDelayed: true, assignedSE: "Rajesh Kumar"
  },
  { 
    id: "ORD-2026-9705", entityName: "BuildWell Materials", date: "2026-04-20T09:15:00", value: 320000, status: "Delivered", 
    items: [{ sku: "BLK-AER-01", name: "AAC Blocks (Pallet)", qty: 100, price: 3200 }], 
    history: { punched: "2026-04-20T09:15:00", processing: "2026-04-20T11:00:00", dispatched: "2026-04-21T08:00:00", transit: "2026-04-21T16:00:00", delivered: "2026-04-22T14:00:00" }, 
    isDelayed: false, assignedSE: "Suresh Singh"
  },
  { 
    id: "ORD-2026-9950", entityName: "Balaji Traders", date: "2026-04-30T11:00:00", value: 84000, status: "Punched", 
    items: [{ sku: "STL-TMT-08", name: "Steel TMT Bar 8mm (Bundle)", qty: 20, price: 4200 }], 
    history: { punched: "2026-04-30T11:00:00" }, 
    isDelayed: false, assignedSE: "Anita Desai"
  },
  { 
    id: "ORD-2026-9900", entityName: "Metro Hardware", date: "2026-04-28T09:30:00", value: 162500, status: "Dispatched", 
    items: [{ sku: "PTY-WLL-20", name: "Wall Putty 20kg", qty: 250, price: 650 }], 
    history: { punched: "2026-04-28T09:30:00", processing: "2026-04-28T14:00:00", dispatched: "2026-04-29T10:00:00" }, 
    isDelayed: false, assignedSE: "Vikram Sharma"
  }
];

const INCENTIVE_TIERS = [
  { value: 890000, label: "2.00% TOD (Quarterly)" },
  { value: 1190000, label: "2.75% TOD (Quarterly)" },
  { value: 1490000, label: "3.25% TOD (Quarterly)" },
  { value: 2000000, label: "Goa Trip (National Tour)" },
  { value: 4500000, label: "Thailand Trip (1 Ticket)" },
  { value: 7000000, label: "Thailand Trip (2 Tickets)" },
  { value: 10000000, label: "Thailand (x3) / Bali (x2)" }
];

// --- UTILS ---
const calculateInfluencerStatus = (lastActivityDate) => {
  if (!lastActivityDate) return 'Dormant';
  const lastActive = new Date(lastActivityDate);
  const today = new Date('2026-04-30'); 
  const diffTime = Math.abs(today - lastActive);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
  return diffDays <= 90 ? 'Active' : 'Dormant';
};

const getCategoryColor = (category) => {
  switch(category) {
    case 'Architect': return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Contractor': return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'Mason': return 'bg-orange-50 text-orange-700 border-orange-200';
    case 'Plumber': return 'bg-slate-100 text-slate-700 border-slate-200';
    default: return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

const getPriorityColor = (priority) => {
  switch(priority) {
    case 'P0': return 'bg-red-100 text-red-800 border-red-200';
    case 'P1': return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'P2': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'P3': return 'bg-slate-100 text-slate-700 border-slate-200';
    case 'P4': return 'bg-gray-100 text-gray-600 border-gray-200';
    default: return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}

const getInitials = (name) => {
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
};

const formatTimeStr = (totalSeconds) => {
  const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
  const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
  const s = (totalSeconds % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
};

const getNextIncentive = (ytdRevenue) => {
  return INCENTIVE_TIERS.find(t => t.value > ytdRevenue) || INCENTIVE_TIERS[INCENTIVE_TIERS.length - 1];
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [userView, setUserView] = useState('RM SE View');

  // GLOBALIZE ALL MUTABLE STATE TO PREVENT LOSS ON UNMOUNT (TAB SWITCHING)
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [rhTasks, setRhTasks] = useState(MOCK_RH_TASKS);
  const [leads, setLeads] = useState(MOCK_LEADS);
  const [dealers, setDealers] = useState(MOCK_DEALERS);
  const [influencers, setInfluencers] = useState(MOCK_INFLUENCERS);
  const [orders, setOrders] = useState(MOCK_ORDERS);
  
  const [calendarEvents, setCalendarEvents] = useState({
    10: { type: 'macro', label: 'North Region Visit', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
    15: { type: 'beat', label: 'Beat Plan (3 entities)', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  });
  const [calendarStatus, setCalendarStatus] = useState('draft');

  return (
    <div className="flex h-screen bg-[#E2E8F0] text-slate-800 font-sans overflow-hidden">
      {/* SIDEBAR */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} flex-shrink-0 bg-[#F1F5F9] border-r border-slate-300 transition-all duration-300 flex flex-col z-20`}>
        <div className="h-16 flex items-center px-6 border-b border-slate-300">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900">
            <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-white text-xs font-serif shadow-sm">
              DMS
            </div>
            {isSidebarOpen && <span>Chiraag</span>}
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 custom-scrollbar">
          <ul className="space-y-1.5 px-4">
            <SidebarItem icon={<LayoutDashboard size={18} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} isOpen={isSidebarOpen} />
            <SidebarItem icon={<Users size={18} />} label="Network Directory" active={activeTab === 'directory'} onClick={() => setActiveTab('directory')} isOpen={isSidebarOpen} />
            <SidebarItem icon={<ShoppingCart size={18} />} label="Place Orders" active={activeTab === 'place_orders'} onClick={() => setActiveTab('place_orders')} isOpen={isSidebarOpen} />
            <SidebarItem icon={<Truck size={18} />} label="Track Orders" active={activeTab === 'track_orders'} onClick={() => setActiveTab('track_orders')} isOpen={isSidebarOpen} />
            <SidebarItem icon={<KanbanSquare size={18} />} label="Lead Manager" active={activeTab === 'leads'} onClick={() => setActiveTab('leads')} isOpen={isSidebarOpen} />
            <SidebarItem icon={<CalendarIcon size={18} />} label="Calendar" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} isOpen={isSidebarOpen} />
          </ul>
        </nav>

        <div className="border-t border-slate-300 bg-slate-50 flex flex-col flex-shrink-0">
          <div className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center font-bold text-slate-700 flex-shrink-0 shadow-inner border border-slate-400/20">
              {MOCK_USER.name.split(' ').map(n => n[0]).join('')}
            </div>
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{MOCK_USER.name}</p>
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider truncate">{userView}</p>
              </div>
            )}
          </div>
          {isSidebarOpen && (
            <div className="px-4 pb-4 animate-in fade-in duration-200">
              <div className="relative">
                <select 
                  value={userView}
                  onChange={(e) => setUserView(e.target.value)}
                  className="w-full bg-white border border-slate-300 text-slate-700 text-xs font-bold rounded-lg pl-3 pr-8 py-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer appearance-none shadow-sm"
                >
                  <option value="RM SE View">RM SE View</option>
                  <option value="RH View">RH View</option>
                  <option value="DIRECTOR VIEW">DIRECTOR VIEW</option>
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden relative z-10">
        <header className="h-16 bg-[#F1F5F9] border-b border-slate-300 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-4 flex-1">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 -ml-2 text-slate-500 hover:bg-slate-200 rounded-lg transition-colors">
              <LayoutDashboard size={20} />
            </button>
            <div className="relative max-w-lg w-full hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search entities, orders, leads..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-200/60 border border-transparent rounded-md text-sm focus:bg-white focus:border-blue-400 transition-all outline-none text-slate-700 font-medium"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors">
              <Plus size={18} />
            </button>
            <button className="relative p-2 text-slate-500 hover:bg-slate-200 rounded-full transition-colors">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-[#F1F5F9]"></span>
            </button>
          </div>
        </header>

        {/* DYNAMIC VIEWPORT */}
        <div className="flex-1 overflow-auto bg-[#E2E8F0] p-6 lg:p-8 custom-scrollbar">
          {activeTab === 'dashboard' && (
            userView === 'RH View' 
              ? <RHDashboardView rhTasks={rhTasks} setRhTasks={setRhTasks} team={MOCK_TEAM} dealers={dealers} influencers={influencers} /> 
              : <DashboardView tasks={tasks} setTasks={setTasks} dealers={dealers} leads={leads} influencers={influencers} />
          )}
          {activeTab === 'leads' && <LeadManagerView leads={leads} setLeads={setLeads} userView={userView} dealers={dealers} />}
          {activeTab === 'directory' && <NetworkDirectoryView dealers={dealers} setDealers={setDealers} influencers={influencers} setInfluencers={setInfluencers} userView={userView} />}
          {activeTab === 'place_orders' && <OrderWizardView dealers={dealers} addOrder={(o) => setOrders([o, ...orders])} userView={userView} />}
          {activeTab === 'track_orders' && <OrderTrackingView orders={orders} />}
          {activeTab === 'calendar' && <CalendarView userView={userView} events={calendarEvents} setEvents={setCalendarEvents} approvalStatus={calendarStatus} setApprovalStatus={setCalendarStatus} dealers={dealers} influencers={influencers} />}
        </div>
      </main>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function SidebarItem({ icon, label, active, onClick, isOpen }) {
  return (
    <li>
      <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-semibold ${
          active 
            ? 'bg-blue-100/60 text-blue-700' 
            : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
        }`}
      >
        <span className={`${active ? 'text-blue-700' : 'text-slate-400'}`}>
          {icon}
        </span>
        {isOpen && <span>{label}</span>}
      </button>
    </li>
  );
}

// --- COMPONENT: DashboardView (SE) ---
function DashboardView({ tasks, setTasks, dealers, leads, influencers }) {
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  
  const fomoDealers = [...dealers]
    .map(d => {
       const nextIncentive = getNextIncentive(d.ytdRevenue);
       return { ...d, delta: nextIncentive.value - d.ytdRevenue, nextLabel: nextIncentive.label };
    })
    .filter(d => d.delta > 0)
    .sort((a, b) => a.delta - b.delta)
    .slice(0, 3);

  const urgentLeads = leads.filter(l => l.tag === 'HOT' || l.type === 'Support');

  const toggleTimer = (taskId) => {
    setTasks(prev => prev.map(task => {
      if (task.id !== taskId && !task.isActive && tasks.some(t => t.isActive)) return task; 
      if (task.id === taskId) return { ...task, isActive: !task.isActive };
      return { ...task, isActive: false };
    }));
  };

  const markComplete = (taskId) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'completed', isActive: false } : task
    ));
  };

  const handleAddTask = (newTask) => {
    setTasks([{ ...newTask, id: Date.now(), status: 'pending', timeLogged: 0, isActive: false }, ...tasks]);
    setIsAddTaskOpen(false);
  };

  const monthlyProgress = (MOCK_USER.monthlySales / MOCK_USER.monthlyTarget) * 100;
  const quarterlyProgress = (MOCK_USER.quarterlySales / MOCK_USER.quarterlyTarget) * 100;

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      {isAddTaskOpen && <AddTaskModal dealers={dealers} influencers={influencers} onClose={() => setIsAddTaskOpen(false)} onSave={handleAddTask} />}
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Dashboard</h1>
        <p className="text-slate-500 font-medium mt-1">Welcome back, {MOCK_USER.name}. Here's your day at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-2">
               <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Monthly Sales Progress</span>
               <Target className="text-blue-500 opacity-80" size={20} />
            </div>
            <div className="mt-2">
               <div className="text-2xl font-black text-slate-900 tracking-tight">₹{(MOCK_USER.monthlySales/100000).toFixed(2)}L <span className="text-sm font-bold text-slate-400">/ ₹{(MOCK_USER.monthlyTarget/100000).toFixed(2)}L</span></div>
               <div className="w-full bg-slate-100 rounded-full h-2.5 mt-3 overflow-hidden shadow-inner">
                  <div className="bg-blue-500 h-2.5 rounded-full transition-all" style={{ width: `${Math.min(monthlyProgress, 100)}%` }}></div>
               </div>
               <p className="text-[11px] font-bold text-blue-600 mt-2">{monthlyProgress.toFixed(1)}% Completed</p>
            </div>
         </div>
         <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-2">
               <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quarterly Sales Progress</span>
               <Award className="text-emerald-500 opacity-80" size={20} />
            </div>
            <div className="mt-2">
               <div className="text-2xl font-black text-slate-900 tracking-tight">₹{(MOCK_USER.quarterlySales/100000).toFixed(2)}L <span className="text-sm font-bold text-slate-400">/ ₹{(MOCK_USER.quarterlyTarget/100000).toFixed(2)}L</span></div>
               <div className="w-full bg-slate-100 rounded-full h-2.5 mt-3 overflow-hidden shadow-inner">
                  <div className="bg-emerald-500 h-2.5 rounded-full transition-all" style={{ width: `${Math.min(quarterlyProgress, 100)}%` }}></div>
               </div>
               <p className="text-[11px] font-bold text-emerald-600 mt-2">{quarterlyProgress.toFixed(1)}% Completed</p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          <div className="bg-[#F8FAFC] rounded-xl border border-slate-300/60 overflow-hidden shadow-sm">
            <div className="px-6 py-5 flex justify-between items-center border-b border-slate-200">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-slate-700 flex items-center gap-2">
                  <CheckCircle size={20} className="text-blue-500" />
                  Daily To-Do List
                </h2>
                <span className="text-xs font-semibold bg-slate-200/70 text-slate-600 px-3 py-1 rounded-full">
                  {tasks.filter(t => t.status === 'completed').length} / {tasks.length} Completed
                </span>
              </div>
              <button onClick={() => setIsAddTaskOpen(true)} className="flex items-center gap-1.5 text-sm font-bold bg-white border border-slate-300 shadow-sm text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                 <Plus size={16}/> Add Task
              </button>
            </div>
            <div className="p-4 space-y-3">
              {tasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onToggle={() => toggleTimer(task.id)}
                  onComplete={() => markComplete(task.id)}
                  isAnyActive={tasks.some(t => t.isActive && t.id !== task.id)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FDF8F6] rounded-xl border border-red-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 flex items-center gap-2 border-b border-red-100">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <h2 className="text-[15px] font-bold text-red-900">Urgent Dealer Alerts</h2>
            </div>
            <div className="p-4 space-y-3">
              {urgentLeads.map(lead => (
                <div key={lead.id} className="p-4 bg-white border border-red-100 rounded-lg shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-sm font-bold text-slate-800">{lead.title}</h3>
                    <span className="text-[10px] font-bold bg-white text-red-600 border border-red-200 px-2 py-0.5 rounded shadow-sm">HOT</span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
                    <MapPin size={12} /> {lead.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FAF5EF] rounded-xl border border-orange-200/60 shadow-sm overflow-hidden">
             <div className="px-6 py-4 border-b border-orange-100/50">
              <h2 className="text-[15px] font-bold text-amber-900 flex items-center gap-2">
                <TrendingUp size={18} className="text-amber-500" />
                Incentive Targets (FOMO)
              </h2>
            </div>
            <div className="p-0">
              {fomoDealers.length === 0 ? (
                <div className="p-6 text-center text-sm font-medium text-slate-500">All dealers have achieved targets!</div>
              ) : fomoDealers.map(dealer => (
                <div key={dealer.id} className="p-5 border-b border-orange-100/30 last:border-0 flex justify-between items-center hover:bg-orange-50/30 transition-colors">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">{dealer.name}</h3>
                    <p className="text-[11px] font-medium text-slate-500 mt-0.5">Next: {dealer.nextLabel}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-red-700 bg-red-100 px-2.5 py-1 rounded whitespace-nowrap">
                      ₹{(dealer.delta/1000).toFixed(0)}k to unlock incentive
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddTaskModal({ dealers, influencers, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Meeting', 
    meetingType: 'Dealer/Distributor Visit', 
    stakeholder: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.notes) return;
    if (formData.category === 'Meeting' && !formData.stakeholder) {
      alert('Please select a stakeholder for the meeting.');
      return;
    }
    
    let typeLabel = formData.category;
    if (formData.category === 'Meeting') {
      typeLabel = formData.meetingType;
    }

    onSave({
      title: formData.title,
      type: typeLabel,
      entity: formData.category === 'Meeting' ? formData.stakeholder : "Internal",
      notes: formData.notes
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200 p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center flex-shrink-0">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <CheckCircle size={20} className="text-blue-600"/> Add Daily Task
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto max-h-[80vh] custom-scrollbar">
           <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Task Title / Agenda <span className="text-red-500">*</span></label>
              <input type="text" required value={formData.title} onChange={e=>setFormData({...formData, title: e.target.value})} placeholder="e.g. Discuss new quarter targets" className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-none font-bold text-slate-800 shadow-sm" />
           </div>

           <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Task Category <span className="text-red-500">*</span></label>
              <select value={formData.category} onChange={e=>setFormData({...formData, category: e.target.value, stakeholder: ''})} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-none font-bold text-slate-700 shadow-sm appearance-none">
                <option value="Meeting">Meeting</option>
                <option value="Databasing">Databasing</option>
              </select>
           </div>

           {formData.category === 'Meeting' && (
             <div className="space-y-5 animate-in fade-in slide-in-from-top-2">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Meeting Type <span className="text-red-500">*</span></label>
                  <select value={formData.meetingType} onChange={e=>setFormData({...formData, meetingType: e.target.value, stakeholder: ''})} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-none font-bold text-slate-700 shadow-sm appearance-none">
                    <option value="Dealer/Distributor Visit">Dealer / Distributor Visit</option>
                    <option value="Influencer Visit">Influencer Visit</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Target Stakeholder <span className="text-red-500">*</span></label>
                  <select value={formData.stakeholder} onChange={e=>setFormData({...formData, stakeholder: e.target.value})} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-none font-bold text-slate-700 shadow-sm appearance-none">
                    <option value="" disabled>Choose a {formData.meetingType.includes('Dealer') ? 'Dealer/Distributor' : 'Influencer'}...</option>
                    {formData.meetingType === 'Dealer/Distributor Visit' 
                      ? dealers.map(d => <option key={d.id} value={d.name}>{d.name}</option>)
                      : influencers.map(inf => <option key={inf.id} value={inf.name}>{inf.name}</option>)
                    }
                  </select>
                </div>
             </div>
           )}

           <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Reasoning / Notes <span className="text-red-500">*</span></label>
              <textarea required value={formData.notes} onChange={e=>setFormData({...formData, notes: e.target.value})} placeholder="Explain the objective or reasoning for this task..." className="w-full p-3 bg-white border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-none font-medium resize-none h-24 shadow-sm" />
           </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 shadow-sm transition-colors">Add to List</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// --- COMPONENT: RHDashboardView ---
function RHDashboardView({ rhTasks, setRhTasks, team, dealers, influencers }) {
  const [selectedTeamMember, setSelectedTeamMember] = useState(null);

  const toggleTimer = (taskId) => {
    setRhTasks(prev => prev.map(task => {
      if (task.id !== taskId && !task.isActive && rhTasks.some(t => t.isActive)) return task; 
      if (task.id === taskId) return { ...task, isActive: !task.isActive };
      return { ...task, isActive: false };
    }));
  };

  const markComplete = (taskId) => {
    setRhTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: 'completed', isActive: false } : task
    ));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col relative">
      <TeamMemberDrawer 
        member={selectedTeamMember} 
        isOpen={!!selectedTeamMember} 
        onClose={() => setSelectedTeamMember(null)} 
        allDealers={dealers}
        allInfluencers={influencers}
      />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">RH Command Center</h1>
        <p className="text-slate-500 font-medium mt-1">North Region Overview. Track performance, efficiency, and approvals.</p>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start mb-2">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Sales vs Target</span>
             <BarChart3 className="text-blue-500 opacity-80" size={20} />
           </div>
           <div>
             <div className="text-3xl font-black text-slate-900 tracking-tight">₹1.04Cr</div>
             <p className="text-xs font-bold text-emerald-600 mt-1">87% of ₹1.2Cr Target</p>
           </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start mb-2">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Regional Orders</span>
             <Package className="text-orange-500 opacity-80" size={20} />
           </div>
           <div>
             <div className="text-3xl font-black text-slate-900 tracking-tight">96</div>
             <p className="text-xs font-bold text-orange-600 mt-1">8 Flagged for Delay</p>
           </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
           <div className="flex justify-between items-start mb-2">
             <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Lead Conversion</span>
             <Target className="text-indigo-500 opacity-80" size={20} />
           </div>
           <div>
             <div className="text-3xl font-black text-slate-900 tracking-tight">19.8%</div>
             <p className="text-xs font-bold text-emerald-600 mt-1">+3.2% from last month</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
             <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Users2 size={20} className="text-indigo-500" />
                  Team Efficiency Matrix
                </h2>
             </div>
             <div className="p-0 overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    <tr>
                      <th className="px-6 py-3 border-b border-slate-200">SE Name</th>
                      <th className="px-6 py-3 border-b border-slate-200">Status</th>
                      <th className="px-6 py-3 border-b border-slate-200 text-right">Hrs Logged</th>
                      <th className="px-6 py-3 border-b border-slate-200 text-right">Sales MTD</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {team.map(se => (
                      <tr 
                        key={se.id} 
                        onClick={() => setSelectedTeamMember(se)}
                        className="hover:bg-blue-50/50 transition-colors cursor-pointer group"
                      >
                        <td className="px-6 py-4 font-bold text-slate-800 group-hover:text-blue-700">{se.name}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${se.status === 'Online' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                            {se.status === 'Online' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>}
                            {se.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-slate-600 font-medium">
                          {(se.timeLogged / 3600).toFixed(1)}h
                        </td>
                        <td className="px-6 py-4 text-right font-bold text-slate-900 group-hover:text-blue-700">
                          ₹{(se.sales/100000).toFixed(1)}L
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
             </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-amber-50/40 rounded-2xl border border-amber-200/60 shadow-sm overflow-hidden">
             <div className="px-6 py-4 border-b border-amber-100/50">
              <h2 className="text-[15px] font-bold text-amber-900 flex items-center gap-2">
                <ClipboardCheck size={18} className="text-amber-600" />
                Pending Approvals ({MOCK_APPROVALS.length})
              </h2>
            </div>
            <div className="p-4 space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar">
              {MOCK_APPROVALS.map(app => (
                <div key={app.id} className="bg-white p-4 rounded-xl border border-amber-100 shadow-sm flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800">{app.seName}</h3>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{app.type} • {app.date}</p>
                    </div>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded shadow-sm">Review Required</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded text-xs font-bold transition-colors">Approve</button>
                    <button className="flex-1 py-1.5 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 rounded text-xs font-bold transition-colors">View Plan</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F8FAFC] rounded-2xl border border-slate-300/60 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50 flex justify-between items-center">
              <h2 className="text-[15px] font-bold text-slate-800 flex items-center gap-2">
                <CheckCircle size={18} className="text-slate-500" />
                My Tasks
              </h2>
              <button className="text-blue-600 hover:bg-blue-50 p-1 rounded transition-colors"><Plus size={16}/></button>
            </div>
            <div className="p-4 space-y-3">
              {rhTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onToggle={() => toggleTimer(task.id)}
                  onComplete={() => markComplete(task.id)}
                  isAnyActive={rhTasks.some(t => t.isActive && t.id !== task.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamMemberDrawer({ member, isOpen, onClose, allDealers, allInfluencers }) {
  if (!member) return null;

  const myDealers = allDealers.filter(d => d.hierarchy?.se === member.name && d.type === 'Dealer');
  const myDistributors = allDealers.filter(d => d.hierarchy?.se === member.name && d.type === 'Distributor');
  const myInfluencers = allInfluencers.filter(inf => inf.mappedSE === member.name);

  const salesPercentage = (member.sales / member.target) * 100;

  return (
    <>
      <div className={`fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <div className={`fixed inset-y-0 right-0 w-full md:w-[550px] bg-white shadow-2xl border-l border-slate-200 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        
        <div className="px-6 py-6 border-b border-slate-200 bg-slate-50 flex justify-between items-start flex-shrink-0 relative">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-slate-700 text-xl font-black shadow-sm border border-slate-200">
               {getInitials(member.name)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{member.name}</h2>
              <div className="flex items-center gap-3 mt-1.5">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <MapPin size={12} /> {member.territory}
                </p>
                <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${member.status === 'Online' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>
                  {member.status === 'Online' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>}
                  {member.status}
                </span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-[#F8FAFC] custom-scrollbar space-y-6">
          
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
             <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5"><TrendingUp size={14}/> Sales Performance (MTD)</h3>
             <div className="flex justify-between items-end mb-2">
               <div>
                 <span className="text-3xl font-black text-slate-900 tracking-tight">₹{(member.sales/100000).toFixed(2)}L</span>
                 <span className="text-sm font-bold text-slate-400 ml-2">/ ₹{(member.target/100000).toFixed(1)}L Target</span>
               </div>
               <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded">{salesPercentage.toFixed(0)}%</span>
             </div>
             <div className="w-full bg-slate-100 rounded-full h-3 mt-4 overflow-hidden shadow-inner">
                <div className={`h-3 rounded-full transition-all ${salesPercentage >= 100 ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(salesPercentage, 100)}%` }}></div>
             </div>
             
             <div className="grid grid-cols-2 gap-4 mt-6 pt-5 border-t border-slate-100">
               <div>
                 <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block mb-1">Orders Punched</span>
                 <div className="text-xl font-black text-slate-800 flex items-center gap-1.5"><ShoppingCart size={18} className="text-slate-400"/> {member.ordersCount}</div>
               </div>
               <div>
                 <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block mb-1">Lead Conversion</span>
                 <div className="text-xl font-black text-emerald-600 flex items-center gap-1.5"><Target size={18} className="text-emerald-400"/> {member.conversion}%</div>
               </div>
             </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5"><Clock size={14}/> Time Allocation</h3>
              <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded shadow-sm border border-slate-200">
                {(member.timeLogged / 3600).toFixed(1)} Hrs Total
              </span>
            </div>
            
            <div className="flex h-6 w-full rounded-lg overflow-hidden shadow-inner mb-4">
              <div style={{width: `${member.taskBreakdown.counter}%`}} className="bg-blue-500 hover:opacity-80 transition-opacity" title={`Counter Visits: ${member.taskBreakdown.counter}%`}></div>
              <div style={{width: `${member.taskBreakdown.influencer}%`}} className="bg-indigo-500 hover:opacity-80 transition-opacity" title={`Influencer Visits: ${member.taskBreakdown.influencer}%`}></div>
              <div style={{width: `${member.taskBreakdown.travel}%`}} className="bg-amber-400 hover:opacity-80 transition-opacity" title={`Travel Time: ${member.taskBreakdown.travel}%`}></div>
              <div style={{width: `${member.taskBreakdown.admin}%`}} className="bg-slate-400 hover:opacity-80 transition-opacity" title={`Admin/Office: ${member.taskBreakdown.admin}%`}></div>
            </div>

            <div className="grid grid-cols-2 gap-y-3 gap-x-4 mt-2">
              <div className="flex items-center gap-2">
                 <span className="w-3 h-3 rounded-full bg-blue-500 shadow-sm"></span>
                 <div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 leading-none">Counter Visits</p><p className="text-sm font-black text-slate-800">{member.taskBreakdown.counter}%</p></div>
              </div>
              <div className="flex items-center gap-2">
                 <span className="w-3 h-3 rounded-full bg-indigo-500 shadow-sm"></span>
                 <div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 leading-none">Influencer Visits</p><p className="text-sm font-black text-slate-800">{member.taskBreakdown.influencer}%</p></div>
              </div>
              <div className="flex items-center gap-2">
                 <span className="w-3 h-3 rounded-full bg-amber-400 shadow-sm"></span>
                 <div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 leading-none">Travel Time</p><p className="text-sm font-black text-slate-800">{member.taskBreakdown.travel}%</p></div>
              </div>
              <div className="flex items-center gap-2">
                 <span className="w-3 h-3 rounded-full bg-slate-400 shadow-sm"></span>
                 <div><p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 leading-none">Admin / Desk</p><p className="text-sm font-black text-slate-800">{member.taskBreakdown.admin}%</p></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
             <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5"><Users2 size={14}/> Network Assignment Map</h3>
             <div className="grid grid-cols-3 gap-3">
               <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                 <Building size={20} className="mx-auto text-sky-500 mb-1"/>
                 <div className="text-2xl font-black text-slate-800">{myDealers.length}</div>
                 <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Dealers</div>
               </div>
               <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                 <Box size={20} className="mx-auto text-indigo-500 mb-1"/>
                 <div className="text-2xl font-black text-slate-800">{myDistributors.length}</div>
                 <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Distributors</div>
               </div>
               <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
                 <Briefcase size={20} className="mx-auto text-orange-500 mb-1"/>
                 <div className="text-2xl font-black text-slate-800">{myInfluencers.length}</div>
                 <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Influencers</div>
               </div>
             </div>
          </div>

        </div>
      </div>
    </>
  );
}

// --- COMPONENT: TaskCard ---
function TaskCard({ task, onToggle, onComplete, isAnyActive }) {
  const [seconds, setSeconds] = useState(task.timeLogged);
  const isCompleted = task.status === 'completed';

  useEffect(() => {
    let interval = null;
    if (task.isActive) {
      interval = setInterval(() => {
        setSeconds(s => s + 1);
      }, 1000);
    } else if (!task.isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [task.isActive, seconds]);

  return (
    <div className={`px-5 py-4 rounded-lg border transition-all duration-200 ${
      isCompleted 
        ? 'bg-slate-100 border-slate-200 opacity-70' 
        : 'bg-[#F1F5F9] border-slate-300'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1.5">
            <h3 className={`text-[15px] font-bold ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
              {task.title}
            </h3>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-200/70 text-slate-600 font-semibold tracking-wide">
              {task.type}
            </span>
          </div>
          <p className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
            <MapPin size={12} className={isCompleted ? 'text-slate-400' : 'text-slate-400'}/> {task.entity}
          </p>
          {task.notes && (
            <div className="mt-2 bg-slate-200/50 p-2 rounded text-[11px] font-medium text-slate-600 italic border-l-2 border-slate-300">
              "{task.notes}"
            </div>
          )}
        </div>

        <div className="flex items-center gap-5">
          <div className={`font-mono text-lg tracking-wider ${isCompleted ? 'text-slate-400' : 'text-slate-500'}`}>
            {formatTimeStr(seconds)}
          </div>
          
          {!isCompleted ? (
            <div className="flex items-center gap-2">
              <button 
                onClick={onToggle}
                disabled={!task.isActive && isAnyActive}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-bold transition-all shadow-sm ${
                  task.isActive 
                    ? 'bg-red-600 text-white hover:bg-red-700' 
                    : isAnyActive 
                      ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                      : 'bg-[#1E293B] text-white hover:bg-black'
                }`}
              >
                {task.isActive ? <Square size={14} className="fill-current"/> : <Play size={14} className="fill-current"/>}
                {task.isActive ? 'Punch Out' : 'Punch In'}
              </button>
              
              {seconds > 0 && !task.isActive && (
                <button onClick={onComplete} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors" title="Mark Complete">
                  <CheckCircle size={20} />
                </button>
              )}
            </div>
          ) : (
            <span className="text-sm font-bold text-emerald-600 flex items-center gap-1.5">
               <CheckCircle2 size={16} /> Done
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// --- COMPONENT: CalendarView ---
function CalendarView({ userView, events, setEvents, approvalStatus, setApprovalStatus, dealers, influencers }) {
  const [currentDate] = useState(new Date(2026, 3, 1)); // April 2026 
  const [calMode, setCalMode] = useState('my_plan'); // my_plan | approvals
  const [selectedDay, setSelectedDay] = useState(null);
  
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();
  
  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  
  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleSubmitApproval = () => {
    if(window.confirm("Submit calendar for RH Approval? It will be locked from further edits.")) {
      setApprovalStatus('pending');
    }
  };

  const handleSaveDayPlan = (day, data) => {
    setEvents(prev => ({ ...prev, [day]: data }));
    setSelectedDay(null);
  };

  const isRH = userView === 'RH View';

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col relative">
      
      {selectedDay && (
        <DayPlannerDrawer 
          day={selectedDay} 
          currentDate={currentDate} 
          existingPlan={events[selectedDay]}
          isLocked={approvalStatus === 'pending' || approvalStatus === 'approved'}
          onClose={() => setSelectedDay(null)} 
          onSave={(data) => handleSaveDayPlan(selectedDay, data)}
          dealers={dealers}
          influencers={influencers}
        />
      )}

      {/* Header & Mode Switcher for RH */}
      <div className="flex-shrink-0 flex justify-between items-end mb-2">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Calendar & Routing</h1>
          <p className="text-slate-500 font-medium mt-1">Plan monthly macros and daily beats.</p>
        </div>
        {isRH && (
          <div className="flex bg-slate-300/40 p-1.5 rounded-lg shadow-inner">
            <button onClick={() => setCalMode('my_plan')} className={`px-5 py-2 text-sm font-bold rounded-md transition-all ${calMode === 'my_plan' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-800'}`}>My Schedule</button>
            <button onClick={() => setCalMode('approvals')} className={`px-5 py-2 text-sm font-bold rounded-md transition-all flex items-center gap-2 ${calMode === 'approvals' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-800'}`}>Team Approvals <span className="bg-amber-500 text-white px-1.5 py-0.5 rounded text-[10px] leading-none">{MOCK_APPROVALS.length}</span></button>
          </div>
        )}
      </div>

      {calMode === 'my_plan' && (
        <>
          <div className="flex justify-between items-center mb-2">
             <div className="flex-1">
              {approvalStatus === 'pending' && <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-xl flex items-center gap-3 shadow-sm font-bold text-sm"><Clock className="text-amber-500" size={18} /> Locked pending Regional Head approval.</div>}
              {approvalStatus === 'approved' && <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center gap-3 shadow-sm font-bold text-sm"><CheckCircle2 className="text-emerald-500" size={18} /> Calendar Approved. Plans will sync to dashboard.</div>}
             </div>
             {approvalStatus === 'draft' || approvalStatus === 'rejected' ? (
                <button onClick={handleSubmitApproval} className="bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-black transition-colors shadow-sm ml-4">
                  Submit for {isRH ? 'Director' : 'RH'} Approval
                </button>
             ) : null}
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <CalendarDays className="text-blue-600" />
                {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-2">
                <button disabled className="p-1.5 rounded bg-white border border-slate-200 text-slate-400 cursor-not-allowed"><ChevronLeft size={20}/></button>
                <button disabled className="p-1.5 rounded bg-white border border-slate-200 text-slate-400 cursor-not-allowed"><ChevronRight size={20}/></button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50/50">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-3 text-center text-[11px] font-bold text-slate-500 uppercase tracking-wider border-r border-slate-200 last:border-r-0">
                  {day}
                </div>
              ))}
            </div>

            <div className="flex-1 grid grid-cols-7 auto-rows-fr">
              {blanks.map(b => <div key={`blank-${b}`} className="bg-slate-50/50 border-b border-r border-slate-100 last:border-r-0"></div>)}
              {days.map(day => {
                const isToday = day === 30; 
                const isPast = day < 30;
                const event = events[day];

                return (
                  <div 
                    key={day} 
                    onClick={() => !isPast && setSelectedDay(day)}
                    className={`border-b border-r border-slate-100 last:border-r-0 p-2 transition-colors relative ${isPast ? 'bg-slate-50/80 cursor-not-allowed opacity-60' : 'bg-white hover:bg-blue-50 cursor-pointer group'}`}
                  >
                    <div className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full mb-1 ${isToday ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-700'}`}>
                      {day}
                    </div>
                    {event && <div className={`text-[10px] font-bold px-2 py-1 rounded border shadow-sm truncate ${event.color}`}>{event.label}</div>}
                    {!isPast && !event && <div className="opacity-0 group-hover:opacity-100 text-[10px] font-bold text-blue-500 mt-2 text-center transition-opacity">+ Plan</div>}
                  </div>
                )
              })}
            </div>
          </div>
        </>
      )}

      {calMode === 'approvals' && isRH && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col p-6 animate-in fade-in">
           <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2"><ClipboardCheck className="text-amber-500"/> Pending Sign-offs</h2>
           <div className="space-y-4">
             {MOCK_APPROVALS.map(app => (
                <div key={app.id} className="border border-slate-200 rounded-xl p-5 flex items-center justify-between bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">
                      {getInitials(app.seName)}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-[15px]">{app.seName}</h3>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{app.type} • {app.date}</p>
                      <p className="text-xs text-slate-500 mt-1 font-medium">{app.entities} entities mapped in route.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="px-5 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-100 shadow-sm transition-colors">View Itinerary</button>
                    <button className="px-5 py-2 bg-emerald-600 border border-emerald-700 rounded-lg text-sm font-bold text-white hover:bg-emerald-700 shadow-sm transition-colors">Approve</button>
                  </div>
                </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
}

function DayPlannerDrawer({ day, currentDate, existingPlan, isLocked, onClose, onSave, dealers, influencers }) {
  const [tab, setTab] = useState(existingPlan?.type || 'macro'); 
  const [macroType, setMacroType] = useState('Market Visit');
  const [macroRegion, setMacroRegion] = useState('North Region');
  const [selectedDealers, setSelectedDealers] = useState([]);
  const [selectedInfluencers, setSelectedInfluencers] = useState([]);
  
  const MANDATE_DEALERS = 2;
  const MANDATE_INFLUENCERS = 2;
  const isMandateMet = selectedDealers.length >= MANDATE_DEALERS && selectedInfluencers.length >= MANDATE_INFLUENCERS;

  const toggleSelection = (id, list, setList) => {
    if(list.includes(id)) setList(list.filter(i => i !== id));
    else setList([...list, id]);
  };

  const handleSave = () => {
    if (tab === 'macro') onSave({ type: 'macro', label: `${macroType} - ${macroRegion}`, color: 'bg-indigo-100 text-indigo-700 border-indigo-200' });
    else {
      if(!isMandateMet) return;
      onSave({ type: 'beat', label: `Beat Plan (${selectedDealers.length + selectedInfluencers.length} entities)`, color: 'bg-emerald-100 text-emerald-700 border-emerald-200' });
    }
  };

  return (
    <>
      <div className={`fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 transition-opacity duration-300 opacity-100`} onClick={onClose} />
      <div className={`absolute inset-y-0 right-0 w-full md:w-[500px] bg-white shadow-2xl border-l border-slate-200 z-50 flex flex-col`}>
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Plan: {currentDate.toLocaleString('default', { month: 'short'})} {day}</h2>
            <p className="text-sm text-slate-500 font-medium">Build routing schedule.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full"><X size={20}/></button>
        </div>

        {isLocked && <div className="bg-amber-50 p-3 text-center text-sm font-bold text-amber-800 border-b border-amber-200">Calendar is locked. Edits are disabled.</div>}

        <div className="flex border-b border-slate-200 px-4 pt-2 bg-white">
          <button onClick={() => setTab('macro')} className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${tab==='macro'?'border-blue-600 text-blue-700':'border-transparent text-slate-500'}`}>Macro Plan</button>
          <button onClick={() => setTab('beat')} className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${tab==='beat'?'border-blue-600 text-blue-700':'border-transparent text-slate-500'}`}>Daily Beat Plan</button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 custom-scrollbar">
          {tab === 'macro' && (
            <div className="space-y-5 animate-in fade-in">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">Macro Activity Type</label>
                <select value={macroType} onChange={e=>setMacroType(e.target.value)} disabled={isLocked} className="w-full p-2.5 border rounded-lg bg-slate-50 text-sm font-bold text-slate-800 outline-none disabled:opacity-50">
                  <option>Market Visit</option><option>Event / Meetup</option><option>Office / Admin</option><option>Leave</option>
                </select>
              </div>
              {macroType === 'Market Visit' && (
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">Region / City</label>
                  <select value={macroRegion} onChange={e=>setMacroRegion(e.target.value)} disabled={isLocked} className="w-full p-2.5 border rounded-lg bg-slate-50 text-sm font-bold text-slate-800 outline-none disabled:opacity-50">
                    <option>North Region</option><option>Delhi NCR</option><option>Haryana Zone</option>
                  </select>
                </div>
              )}
            </div>
          )}

          {tab === 'beat' && (
            <div className="space-y-6 animate-in fade-in">
              {!isMandateMet && !isLocked && (
                <div className="bg-red-50 border border-red-200 p-4 rounded-xl flex gap-3 text-red-800 shadow-sm">
                  <AlertTriangle className="flex-shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="text-sm font-bold">Mandate Not Met</h4>
                    <p className="text-xs mt-1 font-medium">Select at least {MANDATE_DEALERS} Dealers and {MANDATE_INFLUENCERS} Influencers.</p>
                  </div>
                </div>
              )}

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Dealers ({selectedDealers.length}/{MANDATE_DEALERS})</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-2">
                  {dealers.map(d => (
                    <label key={d.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50">
                      <input type="checkbox" checked={selectedDealers.includes(d.id)} onChange={() => toggleSelection(d.id, selectedDealers, setSelectedDealers)} disabled={isLocked} className="w-4 h-4 text-blue-600 rounded" />
                      <div><p className="text-sm font-bold text-slate-800">{d.name}</p><p className="text-[10px] font-bold uppercase text-slate-400">{d.city}</p></div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Influencers ({selectedInfluencers.length}/{MANDATE_INFLUENCERS})</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-2">
                  {influencers.map(inf => (
                    <label key={inf.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50">
                      <input type="checkbox" checked={selectedInfluencers.includes(inf.id)} onChange={() => toggleSelection(inf.id, selectedInfluencers, setSelectedInfluencers)} disabled={isLocked} className="w-4 h-4 text-blue-600 rounded" />
                      <div><p className="text-sm font-bold text-slate-800">{inf.name}</p><p className="text-[10px] font-bold uppercase text-slate-400">{inf.category}</p></div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {!isLocked && (
           <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
             <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-lg">Cancel</button>
             <button onClick={handleSave} disabled={tab === 'beat' && !isMandateMet} className="px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50 shadow-sm">Save Day</button>
           </div>
        )}
      </div>
    </>
  );
}

// --- COMPONENT: LeadManagerView ---
function LeadManagerView({ leads, setLeads, userView, dealers }) {
  const [draggedLeadId, setDraggedLeadId] = useState(null);
  const isRH = userView === 'RH View';
  
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [pendingCloseLead, setPendingCloseLead] = useState(null); 
  const [pendingTransferLead, setPendingTransferLead] = useState(null); 
  const [selectedLead, setSelectedLead] = useState(null); // Detail drawer state

  const handleDragStart = (e, id) => setDraggedLeadId(id);
  const handleDragOver = (e) => e.preventDefault(); 
  
  const handleDrop = (e, columnId) => {
    e.preventDefault();
    if (!draggedLeadId) return;
    if (columnId === 'closed') {
       setPendingCloseLead(draggedLeadId);
       return;
    }
    setLeads(prev => prev.map(lead => {
      if (lead.id === draggedLeadId) {
        if (columnId === 'inbox' && lead.column !== 'inbox') {
          alert("Cannot move an active lead back to Inbox.");
          return lead;
        }
        return { ...lead, column: columnId };
      }
      return lead;
    }));
    setDraggedLeadId(null);
  };

  const handleCloseLeadSubmit = (outcome) => {
    setLeads(prev => prev.map(lead => lead.id === pendingCloseLead ? { ...lead, column: 'closed', outcome: outcome } : lead));
    setPendingCloseLead(null);
    setDraggedLeadId(null);
  };

  const handleAddLead = (newLead) => {
    setLeads([{ ...newLead, id: Date.now(), column: 'inbox', tag: newLead.category?.includes('Sales') ? 'Sales' : 'Support' }, ...leads]);
    setIsAddLeadOpen(false);
  };

  const handleTransferLead = (newSE) => {
    setLeads(prev => prev.map(lead => lead.id === pendingTransferLead.id ? { ...lead, assignedSE: newSE } : lead));
    setPendingTransferLead(null);
  };

  const columnsWithCounts = [
    { id: 'inbox', title: 'Inbox (New)', color: 'bg-[#F4F5F7]', dot: 'bg-slate-400' },
    { id: 'cold', title: 'Cold', color: 'bg-blue-50', dot: 'bg-blue-400' },
    { id: 'warm', title: 'Warm', color: 'bg-[#FEF3C7]', dot: 'bg-amber-400' },
    { id: 'hot', title: 'Hot', color: 'bg-orange-50', dot: 'bg-orange-500' },
    { id: 'closed', title: 'Closed', color: 'bg-[#D1FAE5]', dot: 'bg-emerald-500' }
  ].map(col => ({
    ...col,
    count: leads.filter(l => l.column === col.id).length
  }));

  return (
    <div className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      {isAddLeadOpen && <AddLeadModal isRH={isRH} onClose={() => setIsAddLeadOpen(false)} onSave={handleAddLead} dealersList={dealers} />}
      {pendingCloseLead && <CloseLeadModal onCancel={() => {setPendingCloseLead(null); setDraggedLeadId(null)}} onSave={handleCloseLeadSubmit} />}
      {pendingTransferLead && <TransferLeadModal lead={pendingTransferLead} onClose={() => setPendingTransferLead(null)} onTransfer={handleTransferLead} />}
      {selectedLead && <LeadDetailsDrawer lead={selectedLead} onClose={() => setSelectedLead(null)} isRH={isRH} />}

      <div className="mb-6 flex justify-between items-end flex-shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Lead Manager</h1>
          <p className="text-slate-500 font-medium mt-1">Manage pipeline and dealer support requests.</p>
        </div>
        <button onClick={() => setIsAddLeadOpen(true)} className="bg-[#1E293B] text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-black transition-colors shadow-sm">
          <Plus size={16} /> Add Lead
        </button>
      </div>

      <div className="flex-1 flex gap-5 overflow-x-auto pb-4 custom-scrollbar">
        {columnsWithCounts.map(col => (
          <div key={col.id} className={`flex-shrink-0 w-80 rounded-2xl flex flex-col ${col.color} border border-slate-200/50 shadow-sm transition-colors duration-200`} onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, col.id)}>
            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className={`w-2.5 h-2.5 rounded-full ${col.dot} shadow-sm`}></span>
                <h3 className="font-bold text-slate-800 text-[15px]">{col.title}</h3>
              </div>
              <span className="text-xs font-bold text-slate-600 bg-white/80 px-2.5 py-1 rounded-md shadow-sm border border-slate-200/50">{col.count}</span>
            </div>

            <div className="flex-1 px-4 pb-4 space-y-3 overflow-y-auto custom-scrollbar">
              {leads.filter(lead => lead.column === col.id).length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 pb-10">
                  <KanbanSquare size={32} className="mb-2 opacity-50" />
                  <p className="text-sm font-bold">No tickets</p>
                </div>
              ) : (
                leads.filter(lead => lead.column === col.id).map(lead => {
                  const isHighValue = lead.estimatedValue > 500000;
                  return (
                    <div 
                      key={lead.id} 
                      draggable 
                      onDragStart={(e) => handleDragStart(e, lead.id)} 
                      onClick={() => setSelectedLead(lead)}
                      className={`bg-white p-4 rounded-xl shadow-sm border cursor-grab active:cursor-grabbing hover:shadow-md hover:border-blue-300 transition-all group relative ${lead.outcome === 'Won - Order Placed' || lead.outcome === 'Resolved (Support)' ? 'border-emerald-300' : lead.outcome ? 'border-red-300' : isHighValue && isRH ? 'border-amber-300 ring-1 ring-amber-100' : 'border-slate-200'}`}
                    >
                      {/* High Value Badge for RH */}
                      <div className="flex justify-between items-start mb-2.5">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${col.dot}`}></span>
                          <h4 className="font-bold text-slate-900 text-[14px] leading-tight">{lead.title}</h4>
                        </div>
                        <button className="text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity"><GripVertical size={16} /></button>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-3 font-medium">
                        <MapPin size={12} className="text-slate-400 flex-shrink-0"/><span className="truncate">{lead.location}</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm border ${getPriorityColor(lead.priority)}`}>
                            {lead.priority || 'P3'}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                            {lead.tag || 'Lead'}
                          </span>
                        </div>
                        {lead.type === 'Support' && <AlertCircle size={14} className="text-amber-500" title="Support Request" />}
                      </div>
                      {isRH && (
                        <div className="pt-2 mt-2 border-t border-slate-100 flex justify-between items-center">
                          <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1.5"><UserCircle size={12}/> {lead.assignedSE}</div>
                          {!lead.outcome && <button onClick={(e) => { e.stopPropagation(); setPendingTransferLead(lead); }} className="text-blue-600 hover:bg-blue-50 p-1 rounded transition-colors text-[10px] font-bold flex items-center gap-1" title="Reassign Lead"><ArrowRightLeft size={12}/> Transfer</button>}
                        </div>
                      )}
                      {lead.outcome && <div className={`mt-2 pt-2 border-t border-slate-100 text-[10px] font-bold uppercase tracking-wider ${lead.outcome.includes('Won') || lead.outcome.includes('Resolved') ? 'text-emerald-600' : 'text-red-600'}`}>{lead.outcome}</div>}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- COMPONENT: LeadDetailsDrawer ---
function LeadDetailsDrawer({ lead, onClose, isRH }) {
  if (!lead) return null;

  const isHighValue = lead.estimatedValue > 500000;

  return (
    <>
      <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 transition-opacity duration-300 opacity-100" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 w-full md:w-[600px] bg-white shadow-2xl border-l border-slate-200 z-50 transform transition-transform duration-300 ease-in-out translate-x-0 flex flex-col">
        
        <div className="px-6 py-5 border-b border-slate-200 bg-slate-50 flex-shrink-0 relative">
          <div className="absolute top-5 right-5">
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-full transition-colors"><X size={20} /></button>
          </div>
          <div className="pr-10">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm border ${getPriorityColor(lead.priority)}`}>{lead.priority || 'P3'}</span>
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-white text-slate-600 border border-slate-200 shadow-sm">{lead.tag || 'Lead'}</span>
              {isHighValue && isRH && <span className="bg-red-500 text-white text-[9px] font-black tracking-wider px-2 py-0.5 rounded-md shadow flex items-center gap-1"><AlertCircle size={10}/> High Value</span>}
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">{lead.title}</h2>
            <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1.5 font-bold"><MapPin size={14} className="text-slate-400"/> {lead.location}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-[#F8FAFC] custom-scrollbar space-y-6">
           
           {/* OUTCOME BANNER */}
           {lead.outcome && (
             <div className={`p-4 rounded-xl border shadow-sm font-bold flex items-center gap-2 ${lead.outcome.includes('Won') || lead.outcome.includes('Resolved') ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
               {lead.outcome.includes('Won') || lead.outcome.includes('Resolved') ? <CheckCircle2 size={18}/> : <AlertTriangle size={18}/>}
               Final Outcome: {lead.outcome}
             </div>
           )}

           {/* SITE INFO */}
           <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
             <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-1.5"><Building size={14}/> Site & Project Profile</h3>
             <div className="grid grid-cols-2 gap-y-6 gap-x-6 text-sm">
                <div>
                  <span className="text-slate-400 block mb-1 text-[10px] font-bold uppercase tracking-wider">Site Size</span>
                  <span className="font-bold text-slate-900 text-[15px]">{lead.siteSize ? `${lead.siteSize} Sq Ft` : 'Not specified'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1 text-[10px] font-bold uppercase tracking-wider">Stature of Work</span>
                  <span className="font-bold text-slate-900 text-[15px]">{lead.workStature || 'Standard'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1 text-[10px] font-bold uppercase tracking-wider">Future Potential</span>
                  <span className="font-black text-blue-700 text-[15px]">{lead.futurePotential ? `${lead.futurePotential} Bags` : 'TBD'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1 text-[10px] font-bold uppercase tracking-wider">Existing Kamdhenu Usage</span>
                  <span className="font-bold text-slate-900 text-[15px]">{lead.existingKamdhenuUsage || 'None'}</span>
                </div>
             </div>

             {/* Site Image Placeholder */}
             <div className="mt-6 pt-5 border-t border-slate-100">
                <span className="text-slate-400 block mb-3 text-[10px] font-bold uppercase tracking-wider">Site Imagery</span>
                <div className="w-full h-32 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center text-slate-400 shadow-inner">
                   {lead.siteImage ? (
                     <span className="font-bold text-sm">Image Attached</span>
                   ) : (
                     <div className="flex flex-col items-center gap-1 opacity-60">
                       <Camera size={24}/>
                       <span className="text-xs font-bold uppercase tracking-wider">No image uploaded</span>
                     </div>
                   )}
                </div>
             </div>
           </div>

           {/* KEY CONTACTS */}
           <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
             <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-1.5"><Users size={14}/> Key Contacts</h3>
             <div className="grid grid-cols-2 gap-4">
                <ContactCard role="Customer / Client" name={lead.customerName} phone={lead.customerNumber} />
                <ContactCard role="Architect" name={lead.architectName} phone={lead.architectNumber} />
                <ContactCard role="Contractor" name={lead.contractorName} phone={lead.contractorNumber} />
                <ContactCard role="Purchase Manager" name={lead.purchaseManagerName} phone={lead.purchaseManagerNumber} />
             </div>
           </div>

           {/* SYSTEM TRACKING */}
           <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
             <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-1.5"><Activity size={14}/> System Tracking & Assignment</h3>
             <div className="grid grid-cols-2 gap-y-6 gap-x-6 text-sm">
                <div>
                  <span className="text-slate-400 block mb-1 text-[10px] font-bold uppercase tracking-wider">Assigned SE</span>
                  <span className="font-black text-slate-800 flex items-center gap-1.5 mt-1"><UserCircle size={16} className="text-slate-400"/> {lead.assignedSE || 'Unassigned'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1 text-[10px] font-bold uppercase tracking-wider">Linked Dealer</span>
                  <span className="font-black text-slate-800 flex items-center gap-1.5 mt-1"><Briefcase size={16} className="text-slate-400"/> {lead.linkedDealer || 'None'}</span>
                </div>
                {isRH && (
                  <div className="col-span-2 pt-4 border-t border-slate-100">
                    <span className="text-slate-400 block mb-1 text-[10px] font-bold uppercase tracking-wider">Estimated Regional Value</span>
                    <span className="text-2xl font-black text-emerald-700 tracking-tight">₹{(lead.estimatedValue || 0).toLocaleString()}</span>
                  </div>
                )}
             </div>
           </div>
           
        </div>
      </div>
    </>
  );
}

function ContactCard({ role, name, phone }) {
  if (!name && !phone) return null;
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 shadow-sm">
      <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-1.5">{role}</p>
      <p className="font-bold text-slate-900 text-[13px] truncate">{name || 'Not provided'}</p>
      <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-1"><Phone size={10}/> {phone || 'N/A'}</p>
    </div>
  );
}

function TransferLeadModal({ lead, onClose, onTransfer }) {
  const [selectedSE, setSelectedSE] = useState(lead.assignedSE);

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2"><ArrowRightLeft size={18} className="text-blue-600"/> Transfer Lead</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Target Lead</p>
            <p className="font-bold text-slate-900">{lead.title}</p>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">New Assignee <span className="text-red-500">*</span></label>
            <select value={selectedSE} onChange={e => setSelectedSE(e.target.value)} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-none font-bold text-slate-700">
              <option value="" disabled>Select SE...</option>
              {MOCK_TEAM.map(se => (
                 <option key={se.id} value={se.name}>{se.name} ({se.activeTasks} active leads/tasks)</option>
              ))}
              <option value="Self-Assign">Self-Assign</option>
            </select>
          </div>
        </div>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-lg">Cancel</button>
            <button onClick={() => onTransfer(selectedSE)} disabled={!selectedSE || selectedSE === lead.assignedSE} className="px-5 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm">Confirm Transfer</button>
        </div>
      </div>
    </div>
  );
}

function AddLeadModal({ isRH, onClose, onSave, dealersList }) {
  const [formData, setFormData] = useState({
    title: '', contact: '', category: 'Sales Opportunity', subType: 'New Site', linkedDealer: '', assignToDealer: false,
    location: '', siteImage: null, siteSize: '', futurePotential: '', workStature: 'Standard', architectName: '', architectNumber: '', contractorName: '', contractorNumber: '', purchaseManagerName: '', purchaseManagerNumber: '', customerName: '', customerNumber: '', priority: 'P2', existingKamdhenuUsage: '',
    regionalCategory: 'Project', leadTemperature: 'Warm', assignee: MOCK_USER.name, estimatedValue: 0
  });

  const salesSubTypes = ['New Site', 'Cross-Sell', 'Referral'];
  const techSubTypes = ['Material Testing', 'Quality Validation', 'General Support'];
  const currentSubTypes = formData.category === 'Sales Opportunity' ? salesSubTypes : techSubTypes;

  useEffect(() => { setFormData(prev => ({ ...prev, subType: prev.category === 'Sales Opportunity' ? salesSubTypes[0] : techSubTypes[0] })); }, [formData.category]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.location || !formData.priority) return;
    
    const payload = {
       ...formData,
       type: formData.category.includes('Sales') ? 'Sales' : 'Support',
       assignedSE: isRH ? formData.assignee : MOCK_USER.name,
       estimatedValue: isRH ? Number(formData.estimatedValue) : 0,
       tag: isRH ? formData.leadTemperature : (formData.category.includes('Sales') ? 'Sales' : 'Support')
    };

    onSave(payload);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200 p-4">
      <div className="bg-slate-50 rounded-2xl shadow-2xl border border-slate-300 w-full max-w-4xl overflow-hidden flex flex-col max-h-full animate-in zoom-in-95 duration-200">
        
        <div className="px-6 py-4 border-b border-slate-200 bg-white flex justify-between items-center shadow-sm z-10 flex-shrink-0">
          <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
             <Plus size={20} className="text-blue-600"/> Add New Lead Entry
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-full transition-colors"><X size={24} /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* COLUMN 1 */}
            <div className="space-y-6">
               
               {/* SECTION: SITE INFORMATION */}
               <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                 <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <MapPin size={16} className="text-blue-500"/> Site Information
                 </h3>
                 <div className="space-y-4">
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Project / Site Name <span className="text-red-500">*</span></label>
                      <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-800 transition-colors" placeholder="e.g. Apex Commercial Tower" />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Site Location <span className="text-red-500">*</span></label>
                      <input type="text" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-800 transition-colors" placeholder="Full address or major landmark" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Site Size (Sq Ft)</label>
                        <input type="number" value={formData.siteSize} onChange={e => setFormData({...formData, siteSize: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-800 transition-colors" placeholder="0" />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Stature of Work</label>
                        <select value={formData.workStature} onChange={e => setFormData({...formData, workStature: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-800 transition-colors appearance-none">
                          <option>Premium / High-End</option>
                          <option>Standard / Mid-Range</option>
                          <option>Economy / Mass</option>
                        </select>
                      </div>
                    </div>

                    <div>
                       <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Site Image</label>
                       <div className="w-full border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 p-6 flex flex-col items-center justify-center hover:bg-slate-100 hover:border-blue-400 transition-colors cursor-pointer group">
                          <Camera size={24} className="text-slate-400 group-hover:text-blue-500 mb-2"/>
                          <p className="text-xs font-bold text-slate-600">Click to upload or drag & drop</p>
                          <p className="text-[10px] text-slate-400 font-medium mt-1">JPG, PNG (Max 5MB)</p>
                       </div>
                    </div>
                 </div>
               </div>

               {/* SECTION: ASSESSMENT & LINKING */}
               <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                 <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <TrendingUp size={16} className="text-emerald-500"/> Project Assessment
                 </h3>
                 <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Priority Level <span className="text-red-500">*</span></label>
                        <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})} className={`w-full p-2.5 rounded-lg text-sm outline-none font-bold shadow-sm appearance-none border ${getPriorityColor(formData.priority)}`}>
                          <option value="P0">P0 - Critical / Immediate</option>
                          <option value="P1">P1 - High Priority</option>
                          <option value="P2">P2 - Medium Priority</option>
                          <option value="P3">P3 - Low Priority</option>
                          <option value="P4">P4 - Backlog / Future</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Future Potential (Bags)</label>
                        <input type="number" value={formData.futurePotential} onChange={e => setFormData({...formData, futurePotential: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-800 transition-colors" placeholder="e.g. 5000" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Kamdhenu Products Already in Use?</label>
                      <input type="text" value={formData.existingKamdhenuUsage} onChange={e => setFormData({...formData, existingKamdhenuUsage: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-800 transition-colors" placeholder="e.g. None, or specific product names" />
                    </div>
                    
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Link to Existing Dealer (Optional)</label>
                      <select value={formData.linkedDealer} onChange={e => setFormData({...formData, linkedDealer: e.target.value})} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-800 transition-colors appearance-none">
                        <option value="">Search network...</option>
                        {dealersList.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                      </select>
                    </div>
                 </div>
               </div>

            </div>
            
            {/* COLUMN 2 */}
            <div className="space-y-6">
              
              {/* SECTION: KEY CONTACTS */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                 <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
                    <Users size={16} className="text-amber-500"/> Key Contacts
                 </h3>
                 <div className="space-y-5">
                    
                    {/* Customer */}
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">Customer / Client</p>
                      <div className="grid grid-cols-2 gap-3">
                         <input type="text" value={formData.customerName} onChange={e => setFormData({...formData, customerName: e.target.value})} className="w-full p-2 bg-white border border-slate-200 rounded text-sm outline-none focus:border-blue-500 font-medium" placeholder="Name" />
                         <input type="tel" value={formData.customerNumber} onChange={e => setFormData({...formData, customerNumber: e.target.value.replace(/\D/g, '').slice(0,10)})} className="w-full p-2 bg-white border border-slate-200 rounded text-sm outline-none focus:border-blue-500 font-medium" placeholder="Phone" />
                      </div>
                    </div>

                    {/* Architect */}
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">Architect</p>
                      <div className="grid grid-cols-2 gap-3">
                         <input type="text" value={formData.architectName} onChange={e => setFormData({...formData, architectName: e.target.value})} className="w-full p-2 bg-white border border-slate-200 rounded text-sm outline-none focus:border-blue-500 font-medium" placeholder="Name" />
                         <input type="tel" value={formData.architectNumber} onChange={e => setFormData({...formData, architectNumber: e.target.value.replace(/\D/g, '').slice(0,10)})} className="w-full p-2 bg-white border border-slate-200 rounded text-sm outline-none focus:border-blue-500 font-medium" placeholder="Phone" />
                      </div>
                    </div>

                    {/* Contractor */}
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">Contractor</p>
                      <div className="grid grid-cols-2 gap-3">
                         <input type="text" value={formData.contractorName} onChange={e => setFormData({...formData, contractorName: e.target.value})} className="w-full p-2 bg-white border border-slate-200 rounded text-sm outline-none focus:border-blue-500 font-medium" placeholder="Name" />
                         <input type="tel" value={formData.contractorNumber} onChange={e => setFormData({...formData, contractorNumber: e.target.value.replace(/\D/g, '').slice(0,10)})} className="w-full p-2 bg-white border border-slate-200 rounded text-sm outline-none focus:border-blue-500 font-medium" placeholder="Phone" />
                      </div>
                    </div>

                    {/* Purchase Manager */}
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">Purchase Manager</p>
                      <div className="grid grid-cols-2 gap-3">
                         <input type="text" value={formData.purchaseManagerName} onChange={e => setFormData({...formData, purchaseManagerName: e.target.value})} className="w-full p-2 bg-white border border-slate-200 rounded text-sm outline-none focus:border-blue-500 font-medium" placeholder="Name" />
                         <input type="tel" value={formData.purchaseManagerNumber} onChange={e => setFormData({...formData, purchaseManagerNumber: e.target.value.replace(/\D/g, '').slice(0,10)})} className="w-full p-2 bg-white border border-slate-200 rounded text-sm outline-none focus:border-blue-500 font-medium" placeholder="Phone" />
                      </div>
                    </div>

                 </div>
              </div>

              {/* RH SPECIFIC FIELDS */}
              {isRH && (
                <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-200 shadow-sm">
                   <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wider flex items-center gap-1.5 mb-4 pb-2 border-b border-indigo-200/50"><Users2 size={14}/> Regional Lead Assignment</h4>
                   <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-1.5">Regional Category <span className="text-red-500">*</span></label>
                        <select value={formData.regionalCategory} onChange={e => setFormData({...formData, regionalCategory: e.target.value})} className="w-full p-2.5 bg-white border border-indigo-200 rounded-lg text-sm focus:border-indigo-500 outline-none font-bold text-indigo-900 shadow-sm appearance-none">
                          <option>Project</option><option>Retail</option><option>Institutional</option><option>Government</option><option>Industrial</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-1.5">Est. Value (INR)</label>
                        <input type="number" min="0" value={formData.estimatedValue} onChange={e => setFormData({...formData, estimatedValue: e.target.value})} className="w-full p-2.5 bg-white border border-indigo-200 rounded-lg text-sm focus:border-indigo-500 outline-none font-bold text-indigo-900 shadow-sm" placeholder="₹0" />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block mb-1.5">Assignee (Resource) <span className="text-red-500">*</span></label>
                        <select value={formData.assignee} onChange={e => setFormData({...formData, assignee: e.target.value})} className="w-full p-2.5 bg-white border border-indigo-200 rounded-lg text-sm focus:border-indigo-500 outline-none font-bold text-indigo-900 shadow-sm appearance-none">
                          {MOCK_TEAM.map(se => <option key={se.id} value={se.name}>{se.name}</option>)}
                          <option value="Self-Assign">Self-Assign (RH)</option>
                        </select>
                      </div>
                   </div>
                </div>
              )}

            </div>
          </div>
          
        </form>
        
        <div className="px-6 py-4 bg-white border-t border-slate-200 flex justify-end gap-3 flex-shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10">
          <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
          <button onClick={handleSubmit} className="px-8 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 shadow-md transition-colors flex items-center gap-2">
             Save Lead
          </button>
        </div>
      </div>
    </div>
  );
}

function CloseLeadModal({ onCancel, onSave }) {
  const [outcome, setOutcome] = useState('');

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">Close Lead / Ticket</h2>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-600 font-medium">Please select the final outcome for this item before closing.</p>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Outcome <span className="text-red-500">*</span></label>
            <select value={outcome} onChange={e => setOutcome(e.target.value)} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-none font-bold">
              <option value="" disabled>Select outcome...</option>
              <option value="Won - Order Placed">Won - Order Placed</option>
              <option value="Lost - Chose Competitor">Lost - Chose Competitor</option>
              <option value="Lost - Unresponsive">Lost - Unresponsive</option>
              <option value="Resolved (Support)">Resolved (Support)</option>
            </select>
          </div>
        </div>
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
            <button onClick={onCancel} className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200 rounded-lg">Cancel</button>
            <button onClick={() => onSave(outcome)} disabled={!outcome} className="px-5 py-2 bg-emerald-600 text-white text-sm font-bold rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm">Confirm Close</button>
        </div>
      </div>
    </div>
  );
}

// --- MODAL: Inject Task Modal (RH Specific) ---
function InjectTaskModal({ entityName, onClose }) {
  const [taskData, setTaskData] = useState({ title: '', seName: MOCK_TEAM[0].name, date: '2026-04-30', time: '10:00' });
  const handleInject = (e) => { e.preventDefault(); alert(`Task injected into ${taskData.seName}'s daily beat plan.`); onClose(); };
  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60] flex items-center justify-center animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-amber-200 bg-amber-50"><h2 className="text-lg font-bold text-amber-900 flex items-center gap-2"><Zap size={20} className="text-amber-500" /> Inject Mandatory Task</h2></div>
        <form onSubmit={handleInject} className="p-6 space-y-4">
          <p className="text-sm text-slate-600 mb-2">Override schedule and assign a direct task for <strong className="text-slate-800">{entityName}</strong>.</p>
          <div><label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Target SE (Resource) <span className="text-red-500">*</span></label><select value={taskData.seName} onChange={e => setTaskData({...taskData, seName: e.target.value})} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-amber-500 outline-none font-bold text-slate-700">{MOCK_TEAM.map(se => <option key={se.id} value={se.name}>{se.name}</option>)}</select></div>
          <div><label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Task Instructions <span className="text-red-500">*</span></label><input type="text" required placeholder="e.g., Urgent Audit required today" value={taskData.title} onChange={e => setTaskData({...taskData, title: e.target.value})} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-amber-500 outline-none font-medium" /></div>
          <div className="grid grid-cols-2 gap-4"><div><label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Date</label><input type="date" value={taskData.date} onChange={e => setTaskData({...taskData, date: e.target.value})} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm outline-none font-medium" /></div><div><label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Time</label><input type="time" value={taskData.time} onChange={e => setTaskData({...taskData, time: e.target.value})} className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-sm outline-none font-medium" /></div></div>
          <div className="bg-red-50 p-3 rounded-lg border border-red-100 flex items-start gap-2 mt-4"><AlertCircle size={14} className="text-red-600 mt-0.5" /><p className="text-xs font-medium text-red-800">This task is flagged as <strong>Mandatory</strong> and cannot be removed.</p></div>
          <div className="flex justify-end gap-3 pt-4"><button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button><button type="submit" className="px-5 py-2 bg-amber-500 text-white text-sm font-bold rounded-lg hover:bg-amber-600 shadow-sm flex items-center gap-1.5"><Zap size={14}/> Inject Task</button></div>
        </form>
      </div>
    </div>
  );
}

// --- COMPONENT: DealerProfileDrawer ---
function DealerProfileDrawer({ dealer, isOpen, onClose, userView }) {
  const [activeSubTab, setActiveSubTab] = useState('overview');
  const [isInjectModalOpen, setIsInjectModalOpen] = useState(false);

  if (!dealer) return null;

  const nextIncentive = getNextIncentive(dealer.ytdRevenue);
  const fomoDelta = nextIncentive.value - dealer.ytdRevenue;
  const fomoPercentage = (dealer.ytdRevenue / dealer.target) * 100;
  const isRH = userView === 'RH View';
  const maxMonthValue = Math.max(...(dealer.salesHistory?.map(m => m.value) || [0]), 100000);

  return (
    <>
      <div className={`fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      
      {isInjectModalOpen && <InjectTaskModal entityName={dealer.name} onClose={() => setIsInjectModalOpen(false)} />}

      <div className={`fixed inset-y-0 right-0 w-full md:w-[600px] bg-white shadow-2xl border-l border-slate-200 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">{dealer.name}</h2>
              {dealer.isExclusive && <Star size={16} className="text-amber-500 fill-amber-500" title="Exclusive Entity" />}
            </div>
            <p className="text-sm text-slate-500 flex items-center gap-1 mt-0.5 font-medium">
              <MapPin size={14} /> {dealer.address}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isRH && (
               <button onClick={() => setIsInjectModalOpen(true)} className="flex items-center gap-1 bg-amber-100 text-amber-800 px-3 py-1.5 rounded-md text-xs font-bold hover:bg-amber-200 transition-colors shadow-sm border border-amber-200">
                 <Zap size={14}/> Inject Task
               </button>
            )}
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="flex px-6 border-b border-slate-200 bg-white flex-shrink-0 overflow-x-auto custom-scrollbar">
          {['overview', 'financials', 'logistics', 'crm'].map(tab => (
            <button key={tab} onClick={() => setActiveSubTab(tab)} className={`px-4 py-3 text-sm font-bold border-b-2 whitespace-nowrap transition-colors tracking-wide ${activeSubTab === tab ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'}`}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 custom-scrollbar">
          {activeSubTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-800 mb-5 uppercase tracking-wider flex items-center gap-2"><Building size={16} className="text-blue-500"/> Basic Identity</h3>
                <div className="grid grid-cols-2 gap-y-6 gap-x-6 text-sm">
                  <div>
                    <span className="text-slate-400 block mb-1 text-xs font-bold uppercase tracking-wider">Entity Type</span>
                    <span className="font-bold text-slate-900">{dealer.type}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1 text-xs font-bold uppercase tracking-wider">Legal ID (GST)</span>
                    <span className="font-bold text-slate-900 font-mono bg-slate-100 px-2 py-0.5 rounded">{dealer.legalId}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1 text-xs font-bold uppercase tracking-wider">Connected Distributor</span>
                    <span className="font-bold text-slate-900">{dealer.primaryDistributor || 'None'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block mb-1 text-xs font-bold uppercase tracking-wider">Vintage</span>
                    <span className="font-bold text-slate-900">{dealer.liveDays} days <span className="text-slate-400 font-medium text-xs">(Since {dealer.onboardedDate})</span></span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-800 mb-5 uppercase tracking-wider flex items-center gap-2"><Users size={16} className="text-indigo-500"/> Hierarchy Mapping</h3>
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl text-sm border border-slate-100 shadow-inner">
                  <div className="text-center flex-1">
                    <span className="text-[10px] uppercase text-slate-400 font-bold tracking-wider block mb-1">SE</span>
                    <span className="font-bold text-slate-900">{dealer.hierarchy?.se || 'Unassigned'}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                  <div className="text-center flex-1">
                    <span className="text-[10px] uppercase text-slate-400 font-bold tracking-wider block mb-1">ASM</span>
                    <span className="font-bold text-slate-900">{dealer.hierarchy?.asm || 'Unassigned'}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-300" />
                  <div className="text-center flex-1">
                    <span className="text-[10px] uppercase text-slate-400 font-bold tracking-wider block mb-1">RSM</span>
                    <span className="font-bold text-slate-900">{dealer.hierarchy?.rsm || 'Unassigned'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'financials' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-3 flex items-center gap-1.5"><CreditCard size={14}/> Credit Score</span>
                  <div className="flex items-end gap-2">
                    <span className={`text-3xl font-black tracking-tight ${dealer.creditScore > 700 ? 'text-emerald-600' : dealer.creditScore > 500 ? 'text-amber-600' : 'text-red-600'}`}>
                      {dealer.creditScore === 0 || !dealer.creditScore ? 'N/A' : dealer.creditScore}
                    </span>
                    <span className="text-xs text-slate-400 font-bold mb-1.5">/ 900</span>
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-3 flex items-center gap-1.5"><IndianRupee size={14}/> Pending Dues</span>
                  <div className={`text-3xl font-black tracking-tight ${dealer.pendingCollection > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    ₹{((dealer.pendingCollection||0)/1000).toFixed(0)}k
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider flex items-center gap-2"><TrendingUp size={16} className="text-emerald-500"/> Revenue & Targets</h3>
                
                <div className="mb-6">
                  <div className="flex justify-between items-end mb-3">
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">YTD Revenue</span>
                      <span className="text-2xl font-black text-slate-900 tracking-tight">₹{(dealer.ytdRevenue/100000).toFixed(2)}L</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Annual Target</span>
                      <span className="text-lg font-bold text-slate-600 tracking-tight">₹{(dealer.target/100000).toFixed(2)}L</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3 mb-2 overflow-hidden shadow-inner">
                    <div className={`h-3 rounded-full transition-all duration-1000 ${fomoPercentage >= 100 ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(fomoPercentage, 100)}%` }}></div>
                  </div>
                  <p className="text-xs font-bold text-slate-500 text-right">
                    {fomoPercentage >= 100 ? 'Target Achieved! 🏆' : `${fomoPercentage.toFixed(1)}% Completed`}
                  </p>
                </div>

                {dealer.salesHistory && dealer.salesHistory.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-slate-100">
                     <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6 flex items-center gap-1.5">
                       <BarChart3 size={16} className="text-blue-500"/> Monthly Sales Breakdown (Last 6 Months)
                     </h4>
                     <div className="flex items-end justify-between gap-3 h-40">
                       {dealer.salesHistory.map(month => (
                          <div key={month.label} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                             <div className="w-full bg-blue-50 rounded-t-md relative flex items-end justify-center hover:bg-blue-100 transition-colors" style={{ height: `${Math.max((month.value / maxMonthValue) * 100, 5)}%` }}>
                               <div className="absolute -top-7 opacity-0 group-hover:opacity-100 bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded transition-opacity shadow-md pointer-events-none whitespace-nowrap z-10">
                                 ₹{(month.value/1000).toFixed(0)}k
                               </div>
                               <div className="w-full bg-blue-500 rounded-t-md h-full transition-all border-t border-blue-400"></div>
                             </div>
                             <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{month.label}</span>
                          </div>
                       ))}
                     </div>
                  </div>
                )}

                <div className="pt-5 mt-5 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lifetime Total Revenue</span>
                  <span className="text-lg font-black text-emerald-700">₹{((dealer.totalRevenue||0)/100000).toFixed(2)}L</span>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'logistics' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-slate-800 mb-5 uppercase tracking-wider flex items-center gap-2"><Package size={16} className="text-blue-500"/> Active Orders ({dealer.activeOrders})</h3>
                {dealer.activeOrders === 0 ? (
                  <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
                    <Package size={32} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-sm text-slate-500 font-bold">0 active orders in transit.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="p-5 border border-blue-200 bg-[#F8FAFC] rounded-xl shadow-sm">
                      <div className="flex justify-between items-center mb-5">
                        <span className="text-[15px] font-black text-slate-900">ORD-2026-9921</span>
                        <span className="text-[10px] uppercase tracking-wider font-bold bg-blue-100 text-blue-700 px-2.5 py-1 rounded border border-blue-200">In Transit</span>
                      </div>
                      <div className="relative flex items-center justify-between w-full mb-3 px-1">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 z-0 rounded-full"></div>
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2/3 h-1 bg-blue-500 z-0 rounded-full"></div>
                        
                        <div className="z-10 bg-blue-500 w-4 h-4 rounded-full ring-4 ring-white shadow-sm"></div>
                        <div className="z-10 bg-blue-500 w-4 h-4 rounded-full ring-4 ring-white shadow-sm"></div>
                        <div className="z-10 bg-blue-500 w-4 h-4 rounded-full ring-4 ring-white shadow-sm"></div>
                        <div className="z-10 bg-white border-4 border-slate-300 w-4 h-4 rounded-full ring-4 ring-white shadow-sm"></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider px-1">
                        <span>Punched</span>
                        <span>Warehouse</span>
                        <span>Dispatched</span>
                        <span>Delivered</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <div className="flex justify-between items-center mb-5">
                   <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2"><Box size={16} className="text-orange-500"/> Live Inventory</h3>
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Last Update: {dealer.lastInventoryUpdate || 'N/A'}</span>
                </div>
                
                {!dealer.inventory || dealer.inventory.length === 0 ? (
                  <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
                    <Box size={32} className="mx-auto text-slate-300 mb-2" />
                    <p className="text-sm text-slate-500 font-bold">Inventory data unavailable.</p>
                  </div>
                ) : (
                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                        <tr>
                          <th className="px-5 py-3">SKU / Product</th>
                          <th className="px-5 py-3 text-right">Quantity (Units)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {dealer.inventory.map((inv, idx) => (
                          <tr key={idx} className="bg-white hover:bg-slate-50 transition-colors">
                            <td className="px-5 py-3.5 font-bold text-slate-800">{inv.sku}</td>
                            <td className="px-5 py-3.5 text-right font-black text-slate-600">{inv.qty}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeSubTab === 'crm' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                 <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wider flex items-center gap-2"><Activity size={16} className="text-rose-500"/> Dealer Persona</h3>
                 <div className="bg-[#FAF5EF] border border-orange-200/60 p-4 rounded-xl shadow-inner relative">
                    <QuoteIcon className="absolute top-2 left-2 text-orange-200 opacity-50" size={40} />
                    <p className="text-sm text-slate-700 italic font-medium relative z-10 pl-6 pr-2 py-2">
                      "{dealer.persona || 'No persona notes added.'}"
                    </p>
                 </div>
                 
                 <div className="mt-6 pt-6 border-t border-slate-100">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5"><TrendingUp size={14} className="text-slate-400"/> Incentive FOMO Tracker</h4>
                    {fomoDelta > 0 ? (
                      <div className="bg-red-50 text-red-800 border border-red-200 rounded-xl p-4 text-sm font-bold flex items-center justify-between shadow-sm">
                         <span className="flex items-center gap-2"><AlertCircle size={16}/> Next: {nextIncentive.label}</span>
                         <span className="bg-white px-2 py-1 rounded border border-red-100 shadow-sm text-red-700 tracking-wide">₹{(fomoDelta/1000).toFixed(0)}k to unlock incentive</span>
                      </div>
                    ) : (
                      <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl p-4 text-sm font-bold text-center shadow-sm">
                         🎉 All Incentives Unlocked!
                      </div>
                    )}
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block mb-2">Sites/Leads Provided</span>
                  <div className="text-3xl font-black text-slate-900 tracking-tight">{dealer.sitesProvided || 0}</div>
                  <div className="mt-3 text-xs font-bold text-slate-500"><span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">{dealer.leadConversion || 0}%</span> Conv. Rate</div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block mb-3">Linked Influencers</span>
                  {dealer.linkedInfluencers && dealer.linkedInfluencers.length > 0 ? (
                    <div className="space-y-2">
                      {dealer.linkedInfluencers.map((inf, idx) => (
                        <div key={idx} className="text-sm font-bold text-slate-700 bg-slate-50 px-3 py-1.5 border border-slate-100 rounded-lg flex items-center gap-2 shadow-sm">
                          <UserCircle size={14} className="text-slate-400"/> {inf}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm font-bold text-slate-400 italic">None linked</div>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                 <h3 className="text-sm font-bold text-slate-800 mb-5 uppercase tracking-wider flex items-center gap-2"><MessageSquare size={16} className="text-slate-400"/> Complaints History</h3>
                 {!dealer.complaints || dealer.complaints.length === 0 ? (
                   <div className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
                      <MessageSquare size={32} className="mx-auto text-slate-300 mb-2" />
                      <p className="text-sm text-slate-500 font-bold">No logged complaints.</p>
                   </div>
                 ) : (
                   <div className="space-y-3">
                     {dealer.complaints.map((comp, idx) => (
                       <div key={idx} className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                         <div className="flex justify-between items-start mb-2">
                           <span className="text-xs font-black text-slate-500 tracking-wider uppercase">{comp.id}</span>
                           <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${comp.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                             {comp.status}
                           </span>
                         </div>
                         <p className="text-[15px] text-slate-800 font-bold mb-3">{comp.text}</p>
                         <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5 pt-3 border-t border-slate-100">
                           Resolution Satisfaction: <span className={`px-2 py-0.5 rounded ${comp.satisfaction >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{comp.satisfaction}%</span>
                         </div>
                       </div>
                     ))}
                   </div>
                 )}
              </div>
            </div>
          )}
          
        </div>
      </div>
    </>
  );
}

// Helper icon for styling
function QuoteIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.017 21v-7.391c0-5.714 4.026-6.609 7.983-6.609v2.502c-1.428 0-3.328 1.139-3.328 4.106h3.328v7.392h-7.983zm-14.017 0v-7.391c0-5.714 4.026-6.609 7.983-6.609v2.502c-1.428 0-3.328 1.139-3.328 4.106h3.328v7.392h-7.983z"/>
    </svg>
  );
}

// --- COMPONENT: InfluencerProfileDrawer ---
function InfluencerProfileDrawer({ influencer, isOpen, onClose, userView }) {
  const [isInjectModalOpen, setIsInjectModalOpen] = useState(false);
  
  if (!influencer) return null;
  
  const status = calculateInfluencerStatus(influencer.lastActivityDate);
  const isRH = userView === 'RH View';

  return (
    <>
      <div className={`fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      
      {isInjectModalOpen && <InjectTaskModal entityName={influencer.name} onClose={() => setIsInjectModalOpen(false)} />}

      <div className={`fixed inset-y-0 right-0 w-full md:w-[450px] bg-white shadow-2xl border-l border-slate-200 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="px-6 py-8 border-b border-slate-200 bg-slate-50 flex-shrink-0 relative">
          <div className="absolute top-4 right-4 flex gap-2">
            {isRH && (
              <button onClick={() => setIsInjectModalOpen(true)} className="flex items-center gap-1 bg-amber-100 text-amber-800 px-3 py-1.5 rounded-md text-xs font-bold hover:bg-amber-200 transition-colors shadow-sm border border-amber-200">
                <Zap size={14}/> Inject Task
              </button>
            )}
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 rounded-full transition-colors"><X size={20} /></button>
          </div>

          <div className="flex flex-col items-center text-center mt-4">
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-slate-700 text-3xl font-black mb-4 shadow-sm border border-slate-200 tracking-tighter">
              {getInitials(influencer.name)}
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{influencer.name}</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
               <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-sm border ${getCategoryColor(influencer.category)}`}>
                 {influencer.category}
               </span>
               <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-sm border ${status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                 {status}
               </span>
            </div>
            <div className="flex items-center justify-center gap-4 text-xs font-bold text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
              <span className="flex items-center gap-1.5"><Phone size={14} className="text-slate-400"/> {influencer.phoneNumber}</span>
              <div className="w-px h-4 bg-slate-300"></div>
              <span className="flex items-center gap-1.5"><Hash size={14} className="text-slate-400"/> {influencer.ccrlNumber || 'Pending'}</span>
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 custom-scrollbar space-y-6">
           <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-5 uppercase tracking-wider flex items-center gap-2"><Briefcase size={16} className="text-blue-500"/> Mapping Details</h3>
            <div className="space-y-5">
              <div>
                <span className="text-slate-400 block mb-2 text-[11px] font-bold uppercase tracking-wider">Linked Dealer</span>
                <div className="flex items-center justify-between bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="font-bold text-slate-900 text-[15px]">{influencer.linkedDealer || 'None'}</span>
                  <span className="text-[10px] text-slate-500 font-mono font-bold bg-white px-2 py-1 rounded border border-slate-200">{influencer.linkedDealerId || 'N/A'}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div>
                  <span className="text-slate-400 block mb-1 text-[11px] font-bold uppercase tracking-wider">Mapped SE</span>
                  <span className="font-bold text-slate-800">{influencer.mappedSE}</span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1 text-[11px] font-bold uppercase tracking-wider">Last Activity</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <CalendarCheck size={14} className="text-slate-400"/> 
                    {influencer.lastActivityDate ? influencer.lastActivityDate : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-5 uppercase tracking-wider flex items-center gap-2"><TrendingUp size={16} className="text-emerald-500"/> Performance Metrics</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-4 shadow-sm">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Total Sites Given</span>
                <div className="text-3xl font-black tracking-tight text-slate-900">{influencer.totalSitesGiven}</div>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-4 shadow-sm">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Conversion Rate</span>
                <div className="text-3xl font-black tracking-tight text-emerald-600">{influencer.totalSitesGiven > 0 ? `${influencer.conversionRate}%` : '0%'}</div>
              </div>
            </div>

            <div className="bg-emerald-50/80 rounded-xl border border-emerald-200 p-5 mb-5 shadow-sm">
              <span className="text-[11px] text-emerald-800 font-bold uppercase tracking-wider block mb-2">Lifetime Revenue Generated</span>
              <div className="text-2xl font-black tracking-tight text-emerald-900">
                {influencer.totalSitesGiven > 0 ? `₹${(influencer.revenue/100000).toFixed(2)}L` : '₹0'}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-1.5"><Award size={14}/> Reward / Payout Status</h4>
              {(!influencer.rewardsAccrued && !influencer.rewardsRedeemed) ? (
                <div className="text-sm text-slate-500 font-bold italic bg-slate-50 p-4 rounded-xl border border-slate-200 border-dashed text-center">
                  0 Points or N/A
                </div>
              ) : (
                <div className="flex justify-between items-center text-sm bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-1">Accrued</span>
                    <span className="font-black text-slate-800 text-lg">{(influencer.rewardsAccrued || 0).toLocaleString()} Pts</span>
                  </div>
                  <div className="h-8 w-px bg-slate-300 mx-4"></div>
                  <div className="text-right">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-1">Redeemed</span>
                    <span className="font-black text-blue-600 text-lg">{(influencer.rewardsRedeemed || 0).toLocaleString()} Pts</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// --- COMPONENT: NetworkDirectoryView ---
function NetworkDirectoryView({ userView, dealers, setDealers, influencers, setInfluencers }) {
  const [activeTab, setActiveTab] = useState('dealers'); 
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  
  // RH Filters
  const [filterRegion, setFilterRegion] = useState('All Regions');
  const [filterSE, setFilterSE] = useState('All SEs');
  const [filterEntityType, setFilterEntityType] = useState('All Types'); // Added Demarcation Filter
  
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDealer, setSelectedDealer] = useState(null); 
  const [selectedInfluencer, setSelectedInfluencer] = useState(null);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const isRH = userView === 'RH View';

  useEffect(() => {
    const handler = setTimeout(() => { setDebouncedSearchTerm(searchTerm); }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const handleTabSwitch = (tab) => {
    if (tab !== activeTab) {
      setIsLoading(true); setActiveTab(tab); setSearchTerm('');
      setTimeout(() => setIsLoading(false), 600);
    }
  };
  
  const handleAddStakeholder = (type, data) => {
    if (type === 'dealer') {
      const newDealer = {
        ...data,
        id: Date.now(),
        isAuthorized: true,
        activeOrders: 0,
        ytdRevenue: 0,
        target: 1000000,
        pendingCollection: 0,
        tier: 'New',
        hierarchy: { se: MOCK_USER.name, asm: 'Rajesh Kumar', rsm: 'Amit Singh' },
        liveDays: 0,
        onboardedDate: new Date().toISOString().split('T')[0],
        creditScore: 0,
        totalRevenue: 0,
        billLots: 0,
        inventory: [],
        complaints: [],
        sitesProvided: 0,
        leadConversion: 0,
        linkedInfluencers: [],
        persona: "Newly added entity."
      };
      setDealers([newDealer, ...dealers]);
    } else {
      const newInfluencer = {
        ...data,
        id: Date.now(),
        mappedSE: MOCK_USER.name,
        lastActivityDate: new Date().toISOString().split('T')[0],
        totalSitesGiven: 0,
        conversionRate: 0,
        revenue: 0,
        rewardsAccrued: 0,
        rewardsRedeemed: 0
      };
      setInfluencers([newInfluencer, ...influencers]);
    }
    setIsAddModalOpen(false);
  };

  const currentData = activeTab === 'dealers' ? dealers : influencers;
  
  const filteredData = currentData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || 
                          item.city.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                          (item.id && item.id.toString().includes(debouncedSearchTerm));
    
    let mappedSE = activeTab === 'dealers' && item.hierarchy ? item.hierarchy.se : item.mappedSE;
    const matchesSE = filterSE === 'All SEs' || mappedSE === filterSE;
    const matchesRegion = !isRH || filterRegion === 'All Regions' || item.region === filterRegion;
    const matchesType = activeTab === 'dealers' && filterEntityType !== 'All Types' ? item.type === filterEntityType : true;

    return matchesSearch && matchesSE && matchesRegion && matchesType;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col h-full relative">
      <DealerProfileDrawer dealer={selectedDealer} isOpen={!!selectedDealer} onClose={() => setSelectedDealer(null)} userView={userView} />
      <InfluencerProfileDrawer influencer={selectedInfluencer} isOpen={!!selectedInfluencer} onClose={() => setSelectedInfluencer(null)} userView={userView} />
      {isAddModalOpen && <AddStakeholderModal onClose={() => setIsAddModalOpen(false)} onSave={handleAddStakeholder} dealersList={dealers} />}

      <div className="flex justify-between items-end flex-shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Network Directory</h1>
          <p className="text-slate-500 font-medium mt-1">Manage Dealers, Distributors, and Influencers.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-slate-300/40 p-1.5 rounded-lg shadow-inner">
            <button onClick={() => handleTabSwitch('dealers')} className={`px-5 py-2 text-sm font-bold rounded-md transition-all ${activeTab === 'dealers' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-800'}`}>Dealers & Distributors</button>
            <button onClick={() => handleTabSwitch('influencers')} className={`px-5 py-2 text-sm font-bold rounded-md transition-all ${activeTab === 'influencers' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-800'}`}>Influencers</button>
          </div>
          <button onClick={() => setIsAddModalOpen(true)} className="bg-[#1E293B] text-white px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-black transition-colors shadow-sm">
            <UserPlus size={16} /> Add Stakeholder
          </button>
        </div>
      </div>

      <div className="bg-[#F8FAFC] p-5 rounded-2xl shadow-sm border border-slate-300/60 flex-1 flex flex-col">
        <div className="flex flex-wrap gap-4 mb-6 flex-shrink-0 items-center">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder={`Search by name, ID, or city...`} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 shadow-sm rounded-xl text-sm font-medium focus:border-blue-500 outline-none text-slate-800 transition-colors" />
          </div>
          
          {activeTab === 'dealers' && (
            <div className="relative">
              <select 
                value={filterEntityType} 
                onChange={(e) => setFilterEntityType(e.target.value)}
                className="pl-4 pr-10 py-3 bg-white border border-slate-200 shadow-sm rounded-xl text-sm font-bold text-slate-700 outline-none appearance-none focus:border-blue-500"
              >
                <option value="All Types">All Entity Types</option>
                <option value="Distributor">Distributors Only</option>
                <option value="Dealer">Dealers Only</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
            </div>
          )}

          {isRH && (
            <div className="flex gap-4">
               <div className="relative">
                 <select value={filterRegion} onChange={(e) => setFilterRegion(e.target.value)} className="pl-4 pr-10 py-3 bg-white border border-slate-200 shadow-sm rounded-xl text-sm font-bold text-slate-700 outline-none appearance-none focus:border-blue-500">
                   <option value="All Regions">All Regions (Jurisdiction)</option>
                   <option value="Delhi NCR">Delhi NCR</option>
                   <option value="Haryana Zone">Haryana Zone</option>
                 </select>
                 <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
               </div>
               
               <div className="relative">
                 <select value={filterSE} onChange={(e) => setFilterSE(e.target.value)} className="pl-4 pr-10 py-3 bg-white border border-slate-200 shadow-sm rounded-xl text-sm font-bold text-slate-700 outline-none appearance-none focus:border-blue-500">
                   <option value="All SEs">All SEs (Team)</option>
                   {MOCK_TEAM.map(se => <option key={se.id} value={se.name}>{se.name}</option>)}
                 </select>
                 <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
               </div>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar relative">
          {isLoading && <div className="absolute inset-0 bg-[#F8FAFC]/90 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-xl"><Loader2 className="animate-spin text-blue-600 mb-4" size={40} /></div>}
          {!isLoading && filteredData.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center py-20">
              <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mb-4"><Search size={32} className="text-slate-400" /></div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">No {activeTab === 'dealers' ? 'Dealers & Distributors' : 'Influencers'} mapped to your territory.</h3>
              <p className="text-sm text-slate-500 font-medium">Try adjusting your filters or check for typos.</p>
            </div>
          )}
          
          {/* DEALER CARDS - GLANCE VIEW */}
          {!isLoading && activeTab === 'dealers' && filteredData.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredData.map(dealer => {
                const nextIncentive = getNextIncentive(dealer.ytdRevenue);
                const fomoDelta = nextIncentive.value - dealer.ytdRevenue;
                const fomoAlert = fomoDelta > 0 && fomoDelta <= 500000; 
                
                return (
                  <div key={dealer.id} onClick={() => setSelectedDealer(dealer)} className="border border-slate-200 rounded-2xl p-6 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer bg-white group flex flex-col h-full shadow-sm relative">
                    {/* RH Assignment Badge */}
                    {isRH && (
                       <span className="absolute -top-3 -right-2 bg-indigo-100 text-indigo-800 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-indigo-200 shadow-sm flex items-center gap-1.5 z-10">
                          <UserCircle size={12}/> {dealer.hierarchy?.se || 'N/A'}
                       </span>
                    )}

                    <div className="flex justify-between items-start mb-6 mt-1">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors tracking-tight">{dealer.name}</h3>
                          {dealer.isExclusive && <Star size={16} className="text-amber-500 fill-amber-500" title="Exclusive Entity" />}
                        </div>
                        <p className="text-xs text-slate-500 flex items-center gap-1.5 font-bold">
                          <MapPin size={12} className="text-slate-400"/> {dealer.city}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border shadow-sm ${dealer.type === 'Distributor' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-sky-50 text-sky-700 border-sky-200'}`}>
                          {dealer.type}
                        </span>
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border ${dealer.isAuthorized ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                          {dealer.isAuthorized ? 'Authorized' : 'Prospect'}
                        </span>
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border shadow-sm ${
                          dealer.tier === 'Top' ? 'bg-purple-50 text-purple-700 border-purple-200' : 
                          dealer.tier === 'Active' ? 'bg-blue-50 text-blue-700 border-blue-200' : 
                          dealer.tier === 'Slow' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-red-50 text-red-700 border-red-200'
                        }`}>
                          {dealer.tier}
                        </span>
                      </div>
                    </div>

                    <div className="mt-auto pt-5 border-t border-slate-100 grid grid-cols-2 gap-y-5 gap-x-4">
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-1.5">YTD Revenue</p>
                        <p className="text-[16px] font-black text-slate-800 tracking-tight">₹{((dealer.ytdRevenue || 0)/100000).toFixed(1)}L</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-1.5">Pending Dues</p>
                        <p className={`text-[16px] font-black tracking-tight ${dealer.pendingCollection > 0 ? 'text-red-600' : 'text-slate-800'}`}>
                           ₹{((dealer.pendingCollection || 0)/1000).toFixed(0)}k
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-1.5">Active Orders</p>
                        <div className="flex items-center gap-1.5 text-[16px] font-black text-slate-800 tracking-tight">
                          <Package size={16} className="text-slate-400"/> {dealer.activeOrders || 0}
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider mb-1.5">Leads Given</p>
                        <div className="flex items-center gap-1.5 text-[16px] font-black text-slate-800 tracking-tight">
                          <Users size={16} className="text-slate-400"/> {dealer.sitesProvided || 0}
                        </div>
                      </div>
                    </div>
                    
                    {fomoAlert && (
                      <div className="mt-5 bg-red-50 rounded-xl p-3 flex items-center justify-center border border-red-200 shadow-sm">
                        <p className="text-xs font-bold text-red-700 tracking-wide flex items-center gap-1.5">
                          <Award size={14} /> ₹{(fomoDelta/1000).toFixed(0)}k to unlock incentive
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* INFLUENCER CARDS - GLANCE VIEW */}
          {!isLoading && activeTab === 'influencers' && filteredData.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
               {filteredData.map(influencer => {
                 const status = calculateInfluencerStatus(influencer.lastActivityDate);
                 return (
                   <div key={influencer.id} onClick={() => setSelectedInfluencer(influencer)} className="border border-slate-200 rounded-2xl p-6 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer bg-white group flex flex-col h-full shadow-sm relative">
                      {/* RH Assignment Badge */}
                      {isRH && (
                         <span className="absolute -top-3 -right-2 bg-indigo-100 text-indigo-800 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-indigo-200 shadow-sm flex items-center gap-1.5 z-10">
                            <UserCircle size={12}/> {influencer.mappedSE}
                         </span>
                      )}
                      
                      <div className="flex justify-between items-start mb-5 mt-1">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-black shadow-inner border border-slate-200 text-lg tracking-tighter">
                             {getInitials(influencer.name)}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors tracking-tight">{influencer.name}</h3>
                            <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1 font-bold">
                              <MapPin size={12} className="text-slate-400"/> {influencer.city}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-5">
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border shadow-sm ${getCategoryColor(influencer.category)}`}>
                          {influencer.category}
                        </span>
                        <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border shadow-sm ${status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                          {status}
                        </span>
                      </div>

                      <div className="mb-5 bg-[#F8FAFC] p-3 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1.5">Linked Dealer</p>
                        <p className="text-sm font-bold text-slate-800 flex items-center gap-2">
                          <Briefcase size={14} className="text-slate-400" />
                          {influencer.linkedDealer || 'None'}
                        </p>
                      </div>

                      <div className="mt-auto pt-5 border-t border-slate-100 grid grid-cols-3 gap-3">
                        <div>
                          <p className="text-[9px] uppercase text-slate-400 font-bold tracking-wider mb-1.5">Leads Given</p>
                          <p className="text-[16px] font-black tracking-tight text-slate-800 flex items-center gap-1"><Users size={14} className="text-slate-400"/> {influencer.totalSitesGiven || 0}</p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase text-slate-400 font-bold tracking-wider mb-1.5">Conversion</p>
                          <p className="text-[16px] font-black tracking-tight text-slate-800">{(influencer.totalSitesGiven || 0) > 0 ? `${influencer.conversionRate}%` : '0%'}</p>
                        </div>
                        <div>
                          <p className="text-[9px] uppercase text-slate-400 font-bold tracking-wider mb-1.5">Rev. Gen.</p>
                          <p className="text-[16px] font-black tracking-tight text-emerald-700">{(influencer.totalSitesGiven || 0) > 0 ? `₹${((influencer.revenue||0)/1000).toFixed(0)}k` : '₹0'}</p>
                        </div>
                      </div>
                   </div>
                 );
               })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- COMPONENT: OrderTrackingView ---
function OrderTrackingView({ orders }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) || order.entityName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch && (statusFilter === 'All' || order.status === statusFilter);
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex justify-between items-end flex-shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Track Orders</h1>
          <p className="text-slate-500 font-medium mt-1">Monitor the real-time fulfillment status of all territory orders.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col relative overflow-hidden">
        <OrderDetailsDrawer order={selectedOrder} isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} />
        
        <div className="p-4 border-b border-slate-200 flex gap-4 justify-between items-center bg-slate-50/50 flex-shrink-0">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search by Order ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm outline-none" />
          </div>
        </div>
        
        <div className="flex-1 overflow-auto">
           <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Entity Name</th>
                  <th className="px-6 py-4 font-semibold">Current Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} onClick={() => setSelectedOrder(order)} className="bg-white hover:bg-slate-50/80 cursor-pointer transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">{order.id}</td>
                    <td className="px-6 py-4 font-medium text-slate-700">{order.entityName}</td>
                    <td className="px-6 py-4 font-medium text-slate-600">
                      <div className="flex items-center gap-2">
                        <span>{order.status}</span>
                        {order.isDelayed && (
                          <span className="flex items-center gap-1 text-[10px] font-bold uppercase text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
                            <AlertTriangle size={10} /> Delayed
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </div>
      </div>
    </div>
  );
}

// --- COMPONENT: OrderDetailsDrawer ---
function OrderDetailsDrawer({ order, isOpen, onClose }) {
  if (!order) return null;
  return (
    <>
      <div className={`fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <div className={`absolute inset-y-0 right-0 w-full md:w-[500px] bg-white shadow-2xl border-l border-slate-200 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">{order.id}</h2>
          <button onClick={onClose} className="p-2"><X size={24} /></button>
        </div>
        <div className="p-6 overflow-y-auto">
          <p className="font-bold mb-4 text-slate-800 text-xl">Total Value: ₹{order.value.toLocaleString()}</p>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-2"><Package size={16} /> Line Items</h3>
            <ul className="space-y-3">
              {order.items.map((item, idx) => (
                <li key={idx} className="flex justify-between items-center bg-white p-3 border border-slate-100 rounded-lg shadow-sm">
                  <div>
                    <p className="text-sm font-bold text-slate-800">{item.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">{item.sku}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-blue-600">{item.qty} units</p>
                    <p className="text-xs font-bold text-slate-500">@ ₹{item.price}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

// --- COMPONENT: OrderWizardView ---
function OrderWizardView({ userView, dealers, addOrder }) {
  const [step, setStep] = useState(1);
  const [selectedEntityId, setSelectedEntityId] = useState('');
  const [entitySearch, setEntitySearch] = useState(''); 
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); 
  
  const isRH = userView === 'RH View';
  const [assignedSE, setAssignedSE] = useState(MOCK_TEAM[0].name);
  
  const [billingAddress, setBillingAddress] = useState('');
  const [shippingMode, setShippingMode] = useState('single'); 
  const [drops, setDrops] = useState([{ id: 'drop-1', address: '', contact: '' }]);
  const [orderItems, setOrderItems] = useState([{ id: 'item-1', sku: '', quantity: 1, price: 0, dropId: 'drop-1' }]);
  
  const [toastMessage, setToastMessage] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedOrderDetails, setSubmittedOrderDetails] = useState(null);

  const selectedEntity = dealers.find(d => d.id === parseInt(selectedEntityId));
  
  const filteredEntities = dealers.filter(d => d.name.toLowerCase().includes(entitySearch.toLowerCase()) || d.type.toLowerCase().includes(entitySearch.toLowerCase()));
  const distributorsList = filteredEntities.filter(d => d.type === 'Distributor');
  const dealersList = filteredEntities.filter(d => d.type === 'Dealer');

  const handleSelectEntity = (entity) => {
    setSelectedEntityId(entity.id.toString());
    setEntitySearch(entity.name);
    setIsDropdownOpen(false);
    setBillingAddress(`${entity.address}, ${entity.city}`);
  };

  useEffect(() => {
    if (step === 1 && selectedEntity) {
      if (selectedEntity.type === 'Dealer' && (!selectedEntity.primaryDistributor || selectedEntity.primaryDistributor === 'None' || selectedEntity.primaryDistributor === 'Direct')) {
        setToastMessage("No primary distributor mapped. ORC will not be applied automatically.");
      } else {
        setToastMessage(null);
      }
    } else {
      setToastMessage(null);
    }
  }, [selectedEntity, step]);

  const handleModeSwitch = (mode) => {
    setShippingMode(mode);
    if (mode === 'single') {
      const firstDrop = drops[0] || { id: 'drop-1', address: '', contact: '' };
      setDrops([firstDrop]);
      setOrderItems(orderItems.map(item => ({ ...item, dropId: firstDrop.id })));
    }
  };

  const addDrop = () => {
    setDrops([...drops, { id: `drop-${Date.now()}`, address: '', contact: '' }]);
  };

  const removeDrop = (idToRemove) => {
    if (drops.length === 1) return;
    const newDrops = drops.filter(d => d.id !== idToRemove);
    setDrops(newDrops);
    setOrderItems(orderItems.map(item => item.dropId === idToRemove ? { ...item, dropId: newDrops[0].id } : item));
  };

  const handleNext = () => {
    if (step === 1 && !selectedEntity) return;
    
    if (step === 2 && !billingAddress.trim()) {
        alert("Billing Address cannot be empty.");
        return;
    }

    if (step === 3) {
      const isInvalid = drops.some(d => !d.address.trim() || !d.contact.trim());
      if (isInvalid) {
         alert("Please fill out all address and contact fields for your drop locations.");
         return;
      }
    }

    if (step === 4) {
      const validItems = orderItems.filter(item => item.sku !== '' && item.quantity > 0);
      if (validItems.length === 0) {
        alert("Please add at least one valid item to the order.");
        return;
      }
      const hasInvalidPrices = validItems.some(item => {
        const prod = MOCK_PRODUCTS.find(p => p.sku === item.sku);
        return prod && item.price < prod.minPrice;
      });
      if (hasInvalidPrices) {
        alert("One or more items are priced below the allowed minimum limit.");
        return;
      }
      
      const newOrder = {
        id: `ORD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        entityName: selectedEntity.name,
        date: new Date().toISOString(),
        value: calculateTotal(),
        status: "Punched",
        items: validItems.map(item => ({
          sku: item.sku,
          name: MOCK_PRODUCTS.find(p=>p.sku===item.sku)?.name || '',
          qty: item.quantity,
          price: item.price
        })),
        history: { punched: new Date().toISOString() },
        isDelayed: false,
        assignedSE: isRH ? assignedSE : MOCK_USER.name
      };
      
      addOrder(newOrder);
      setSubmittedOrderDetails(newOrder);
      setIsSubmitted(true);
      return;
    }
    setStep(s => s + 1);
  };

  const handleBack = () => {
    setStep(s => Math.max(1, s - 1));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...orderItems];
    newItems[index][field] = value;
    
    if (field === 'sku') {
       const product = MOCK_PRODUCTS.find(p => p.sku === value);
       if (product) newItems[index].price = product.price;
    }
    
    setOrderItems(newItems);
  };

  const addItemRow = () => setOrderItems([...orderItems, { id: `item-${Date.now()}`, sku: '', quantity: 1, price: 0, dropId: drops[0].id }]);
  
  const removeItemRow = (index) => {
    if (orderItems.length === 1) return;
    setOrderItems(orderItems.filter((_, idx) => idx !== index));
  };

  const calculateTotal = () => {
    return orderItems.reduce((total, item) => {
      const product = MOCK_PRODUCTS.find(p => p.sku === item.sku);
      if (product && item.quantity > 0) return total + (item.price * item.quantity);
      return total;
    }, 0);
  };

  if (isSubmitted && submittedOrderDetails) {
    return (
      <div className="flex flex-col items-center justify-center h-full animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={40} className="text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Order Submitted Successfully!</h2>
        <p className="text-slate-500 mb-8 text-center max-w-md">
          Order ID <span className="font-mono font-bold text-slate-700">{submittedOrderDetails.id}</span> has been generated for {submittedOrderDetails.entityName}.
          {isRH && <span className="block mt-2 text-xs font-bold text-blue-600 bg-blue-50 py-1 px-2 rounded border border-blue-100">Assigned SE: {submittedOrderDetails.assignedSE}</span>}
          <span className="block mt-2">It is now pending warehouse processing.</span>
        </p>
        <div className="flex gap-4">
          <button onClick={() => { setStep(1); setSelectedEntityId(''); setEntitySearch(''); setBillingAddress(''); setShippingMode('single'); setDrops([{ id: 'drop-1', address: '', contact: '' }]); setOrderItems([{ id: 'item-1', sku: '', quantity: 1, price: 0, dropId: 'drop-1' }]); setIsSubmitted(false); setSubmittedOrderDetails(null); }} className="px-6 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors shadow-sm">
            Punch Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex justify-between items-end flex-shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Place Orders</h1>
          <p className="text-slate-500 font-medium mt-1">Punch new orders directly into the fulfillment pipeline.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
        <div className="pt-8 px-4 md:px-12 relative flex justify-between items-center w-full after:content-[''] after:absolute after:top-[48px] after:left-12 after:right-12 after:h-0.5 after:bg-slate-200 after:-z-10">
          {['Select Entity', 'Billing Details', 'Shipping Info', 'Order Items'].map((label, idx) => {
            const stepNum = idx + 1;
            const isActive = step === stepNum;
            const isCompleted = step > stepNum;
            return (
              <div key={stepNum} className="flex flex-col items-center bg-white px-2 z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors border-2 ${isActive ? 'bg-blue-600 border-blue-600 text-white shadow-md' : isCompleted ? 'bg-white border-blue-600 text-blue-600' : 'bg-white border-slate-300 text-slate-400'}`}>
                  {isCompleted ? <CheckCircle size={16} /> : stepNum}
                </div>
                <span className={`text-[10px] md:text-xs font-bold mt-2 absolute top-[64px] whitespace-nowrap tracking-wider uppercase ${isActive ? 'text-blue-700' : 'text-slate-400'}`}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {toastMessage && (
          <div className="absolute top-[100px] left-0 right-0 bg-amber-50 border-y border-amber-200 px-6 py-3 flex items-center gap-3 animate-in slide-in-from-top-2 z-20">
            <AlertCircle className="text-amber-600" size={18} />
            <p className="text-sm text-amber-800 font-bold">{toastMessage}</p>
          </div>
        )}

        <div className={`flex-1 p-6 md:p-8 overflow-y-auto mt-12 custom-scrollbar ${toastMessage ? 'pt-16' : ''}`}>
          {step === 1 && (
            <div className="max-w-xl mx-auto space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Who is placing this order?</h2>
                <p className="text-sm text-slate-500 font-medium mt-1">Search and select an entity from your assigned territory.</p>
              </div>
              <div className="space-y-3 relative z-30">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Search Network <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text"
                    value={entitySearch}
                    onChange={e => { setEntitySearch(e.target.value); setIsDropdownOpen(true); setSelectedEntityId(''); }}
                    onFocus={() => setIsDropdownOpen(true)}
                    placeholder="Search for Distributor or Dealer..."
                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-300 rounded-xl text-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none font-bold shadow-sm text-[15px]"
                  />
                  {isDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)}></div>
                      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-20 max-h-72 overflow-y-auto custom-scrollbar animate-in fade-in slide-in-from-top-2 duration-200">
                        {distributorsList.length > 0 && (
                          <div className="p-2">
                            <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2 px-3 pt-2">Distributors</div>
                            {distributorsList.map(d => (
                              <div key={d.id} onClick={() => handleSelectEntity(d)} className="px-4 py-3 hover:bg-indigo-50 rounded-lg cursor-pointer flex items-center justify-between group transition-colors">
                                <span className="font-bold text-slate-800">{d.name}</span>
                                <span className="text-[10px] bg-indigo-100 text-indigo-800 border border-indigo-200 px-2.5 py-0.5 rounded shadow-sm font-black uppercase tracking-wider">Distributor</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {dealersList.length > 0 && (
                          <div className={`p-2 ${distributorsList.length > 0 ? 'border-t border-slate-100' : ''}`}>
                            <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2 px-3 pt-2">Dealers</div>
                            {dealersList.map(d => (
                              <div key={d.id} onClick={() => handleSelectEntity(d)} className="px-4 py-3 hover:bg-sky-50 rounded-lg cursor-pointer flex flex-col group transition-colors">
                                <div className="flex items-center justify-between w-full">
                                  <span className="font-bold text-slate-800">{d.name}</span>
                                  <span className="text-[10px] bg-sky-100 text-sky-800 border border-sky-200 px-2.5 py-0.5 rounded shadow-sm font-black uppercase tracking-wider">Dealer</span>
                                </div>
                                <span className="text-[10px] font-bold text-slate-500 mt-1 flex items-center gap-1">
                                  <ChevronRight size={10}/> Mapped to: <span className="text-slate-700">{d.primaryDistributor || 'Direct'}</span>
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                        {filteredEntities.length === 0 && (
                          <div className="p-8 text-center flex flex-col items-center">
                            <Search size={24} className="text-slate-300 mb-2" />
                            <p className="text-sm font-bold text-slate-500">No entities found matching "{entitySearch}"</p>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
              {selectedEntity && (
                <div className="bg-[#F8FAFC] p-5 rounded-xl border border-slate-200 shadow-sm mt-6 animate-in fade-in">
                  <div className="flex items-center gap-4 mb-3">
                     <div className={`w-12 h-12 rounded-full flex items-center justify-center border shadow-inner ${selectedEntity.type === 'Distributor' ? 'bg-indigo-50 text-indigo-600 border-indigo-200' : 'bg-sky-50 text-sky-600 border-sky-200'}`}>
                        <Building size={24} />
                     </div>
                     <div>
                       <h3 className="font-bold text-lg text-slate-900 tracking-tight">{selectedEntity.name}</h3>
                       <p className={`text-[10px] font-black uppercase tracking-wider ${selectedEntity.type === 'Distributor' ? 'text-indigo-600' : 'text-sky-600'}`}>{selectedEntity.type}</p>
                     </div>
                  </div>
                  {selectedEntity.type === 'Dealer' && selectedEntity.primaryDistributor && (
                    <div className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-2 text-sm text-slate-600">
                      <span className="font-bold text-slate-800">Mapped Distributor:</span> {selectedEntity.primaryDistributor}
                    </div>
                  )}

                  {isRH && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                       <h4 className="text-xs font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1.5 mb-3"><Users2 size={14}/> Regional Order Assignment</h4>
                       <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Assign Credit To (SE)</label>
                          <div className="relative">
                            <select value={assignedSE} onChange={e => setAssignedSE(e.target.value)} className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-none font-bold text-slate-700 shadow-sm appearance-none">
                              {MOCK_TEAM.map(se => <option key={se.id} value={se.name}>{se.name}</option>)}
                              <option value="Self-Assign">Self-Assign (RH)</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                          </div>
                       </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {step === 2 && selectedEntity && (
            <div className="max-w-xl mx-auto space-y-6">
              <div className="text-center mb-8"><h2 className="text-2xl font-black text-slate-800 tracking-tight">Confirm Billing Profile</h2><p className="text-sm text-slate-500 font-medium mt-1">Review or override the registered billing information.</p></div>
              <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="px-6 py-5 bg-white border-b border-slate-200 flex items-center gap-3"><FileText className="text-slate-400" size={24} /><div><h3 className="font-black text-slate-900 text-lg tracking-tight">{selectedEntity.name}</h3><p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Registered Entity Name</p></div></div>
                <div className="p-6 space-y-6">
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Legal ID / GSTIN</label>
                    <div className="font-mono font-bold text-slate-900 bg-white px-4 py-2 border border-slate-200 rounded-lg inline-block shadow-sm">
                      {selectedEntity.legalId}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Billing Address <span className="text-red-500">*</span></label>
                    <div className="relative">
                       <textarea 
                         value={billingAddress} 
                         onChange={(e) => setBillingAddress(e.target.value)}
                         className="w-full bg-white px-4 py-3 pr-10 border border-slate-300 rounded-lg text-slate-800 font-bold focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none h-24 shadow-sm"
                       />
                       <MapPin size={16} className="absolute right-3 top-3 text-slate-300" />
                    </div>
                    <p className="text-[10px] font-bold text-blue-600 mt-1.5 flex items-center gap-1"><AlertCircle size={10}/> You can edit this address if billing details have changed for this specific order.</p>
                  </div>

                  {selectedEntity.type === 'Dealer' && (
                    <div className="bg-amber-50/50 text-amber-900 p-4 rounded-xl text-sm border border-amber-200 shadow-sm flex gap-3 items-start">
                      <AlertCircle className="flex-shrink-0 mt-0.5 text-amber-500" size={18} />
                      <div>
                        <p className="font-bold">Over Right Credit (ORC) Enabled</p>
                        <p className="text-xs font-medium text-amber-700 mt-1">This order will route credit logic through {selectedEntity.primaryDistributor || "an unmapped distributor"}.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-center mb-8"><h2 className="text-2xl font-black text-slate-800 tracking-tight">Shipping Destination</h2><p className="text-sm text-slate-500 font-medium mt-1">Where should the inventory be delivered?</p></div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <label className={`relative p-5 border-2 rounded-2xl cursor-pointer transition-all flex flex-col items-start gap-2 ${shippingMode === 'single' ? 'border-blue-600 bg-blue-50/50 shadow-md' : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'}`}>
                  <input type="radio" className="sr-only" checked={shippingMode === 'single'} onChange={() => handleModeSwitch('single')} />
                  <div className="flex items-center gap-3 w-full">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${shippingMode === 'single' ? 'border-blue-600' : 'border-slate-300'}`}>
                      {shippingMode === 'single' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                    </div>
                    <span className="font-black text-slate-900 text-lg">Single Drop</span>
                  </div>
                  <p className="text-xs font-medium text-slate-500 ml-8">Deliver entire order to one specific location</p>
                </label>
                
                <label className={`relative p-5 border-2 rounded-2xl cursor-pointer transition-all flex flex-col items-start gap-2 ${shippingMode === 'multi' ? 'border-blue-600 bg-blue-50/50 shadow-md' : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'}`}>
                  <input type="radio" className="sr-only" checked={shippingMode === 'multi'} onChange={() => handleModeSwitch('multi')} />
                  <div className="flex items-center gap-3 w-full">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${shippingMode === 'multi' ? 'border-blue-600' : 'border-slate-300'}`}>
                      {shippingMode === 'multi' && <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>}
                    </div>
                    <span className="font-black text-slate-900 text-lg">Multi Drop</span>
                  </div>
                  <p className="text-xs font-medium text-slate-500 ml-8">Split order across multiple delivery sites</p>
                </label>
              </div>

              <div className="space-y-4 max-h-[50vh] overflow-y-auto custom-scrollbar pr-2 pb-4">
                 {drops.map((drop, idx) => (
                    <div key={drop.id} className="bg-slate-50 p-6 rounded-xl border border-slate-200 relative animate-in fade-in shadow-sm">
                       {shippingMode === 'multi' && drops.length > 1 && (
                          <button onClick={() => removeDrop(drop.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors"><Trash2 size={18}/></button>
                       )}
                       <h4 className="text-[13px] font-black text-slate-800 uppercase tracking-wider mb-5 pb-3 border-b border-slate-200 flex items-center gap-2">
                         <MapPin size={16} className="text-slate-400"/>
                         {shippingMode === 'multi' ? `Drop Location ${idx + 1}` : 'Delivery Destination'}
                       </h4>
                       <div className="space-y-4">
                          <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Delivery Address <span className="text-red-500">*</span></label>
                            <textarea value={drop.address} onChange={(e) => {
                               const newDrops = [...drops]; newDrops[idx].address = e.target.value; setDrops(newDrops);
                            }} placeholder="Enter full shipping address with landmarks..." className="w-full p-3.5 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-800 focus:border-blue-500 outline-none resize-none h-24 shadow-sm" />
                          </div>
                          <div>
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">Contact Person & Phone <span className="text-red-500">*</span></label>
                            <input type="text" value={drop.contact} onChange={(e) => {
                               const newDrops = [...drops]; newDrops[idx].contact = e.target.value; setDrops(newDrops);
                            }} placeholder="e.g. Site Manager Rahul - 9876543210" className="w-full p-3.5 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-800 focus:border-blue-500 outline-none shadow-sm" />
                          </div>
                       </div>
                    </div>
                 ))}
                 
                 {shippingMode === 'multi' && (
                    <button onClick={addDrop} className="w-full py-5 border-2 border-dashed border-slate-300 rounded-xl text-sm font-bold text-slate-500 hover:text-blue-700 hover:border-blue-400 hover:bg-blue-50/50 transition-all flex items-center justify-center gap-2 mt-4 shadow-sm">
                       <Plus size={18} /> Add Another Drop Location
                    </button>
                 )}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="text-center mb-8"><h2 className="text-2xl font-black text-slate-800 tracking-tight">Configure Order Items</h2><p className="text-sm text-slate-500 font-medium mt-1">Select products, set customized pricing, and map drops.</p></div>
              
              <div className="space-y-5">
                {orderItems.map((item, index) => {
                  const product = MOCK_PRODUCTS.find(p => p.sku === item.sku);
                  const minPrice = product ? product.minPrice : 0;
                  const isBelowMin = product && item.price < minPrice;

                  return (
                    <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative mb-4 animate-in fade-in">
                       {orderItems.length > 1 && (
                         <button onClick={() => removeItemRow(index)} className="absolute top-5 right-5 text-slate-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-colors z-10"><Trash2 size={18}/></button>
                       )}
                       
                       <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                          
                          {/* Left Col: Product & Qty */}
                          <div className="md:col-span-5 space-y-5">
                             <div>
                               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Product / SKU</label>
                               <select value={item.sku} onChange={(e) => handleItemChange(index, 'sku', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-[15px] font-bold text-slate-800 outline-none focus:border-blue-500 focus:bg-white shadow-sm appearance-none">
                                 <option value="" disabled>Select Product...</option>
                                 {MOCK_PRODUCTS.map(prod => (<option key={prod.sku} value={prod.sku}>{prod.name}</option>))}
                               </select>
                             </div>
                             <div>
                               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Quantity (Units)</label>
                               <input type="number" min="1" value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 0)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-black text-slate-800 outline-none focus:border-blue-500 focus:bg-white shadow-sm" />
                             </div>
                          </div>
                          
                          {/* Right Col: Price & Drop Mapping */}
                          <div className="md:col-span-7 space-y-5">
                             <div className="bg-[#F8FAFC] border border-slate-200 p-4 rounded-xl shadow-inner">
                               <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex justify-between items-center mb-4">
                                 Unit Price Adjustment 
                                 {product && <span className="text-emerald-700 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded shadow-sm">Base: ₹{product.price}</span>}
                               </label>
                               
                               <div className="flex items-center gap-5">
                                 <div className="flex-1">
                                   <input 
                                     type="range" 
                                     min={minPrice} 
                                     max={product ? product.price * 1.5 : 1000} 
                                     step="1"
                                     value={item.price || 0}
                                     onChange={(e) => handleItemChange(index, 'price', Number(e.target.value))}
                                     disabled={!product}
                                     className={`w-full h-2 rounded-lg appearance-none cursor-pointer outline-none ${isBelowMin ? 'bg-red-200 accent-red-600' : 'bg-slate-300 accent-blue-600'}`}
                                   />
                                   <div className="flex justify-between mt-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
                                      <span className={isBelowMin ? "text-red-500" : ""}>Min: ₹{minPrice}</span>
                                      <span>Max: ₹{product ? Math.floor(product.price * 1.5) : 0}</span>
                                   </div>
                                 </div>
                                 <div className="w-28 relative">
                                   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                   <input 
                                     type="number" 
                                     value={item.price || 0} 
                                     onChange={(e) => handleItemChange(index, 'price', Number(e.target.value))}
                                     disabled={!product}
                                     className={`w-full pl-7 pr-2 py-2.5 border rounded-xl text-[15px] font-black outline-none shadow-sm transition-colors ${isBelowMin ? 'border-red-300 bg-red-50 text-red-700 focus:border-red-500' : 'border-slate-300 bg-white text-slate-800 focus:border-blue-500'}`}
                                   />
                                 </div>
                               </div>
                               {isBelowMin && <p className="text-[10px] text-red-600 mt-2 font-bold bg-red-100 px-2 py-1 rounded inline-block">Price cannot fall below minimum threshold.</p>}
                             </div>
                             
                             {shippingMode === 'multi' && (
                               <div>
                                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Assign Destination Map</label>
                                 <select value={item.dropId} onChange={(e) => handleItemChange(index, 'dropId', e.target.value)} className="w-full p-3 bg-indigo-50 border border-indigo-200 rounded-xl text-sm font-bold text-indigo-900 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 shadow-sm appearance-none">
                                   {drops.map((drop, i) => (
                                     <option key={drop.id} value={drop.id}>Drop Location {i + 1}: {drop.address ? drop.address.substring(0, 30) + '...' : 'Unspecified'}</option>
                                   ))}
                                 </select>
                               </div>
                             )}
                          </div>
                       </div>
                       
                       {/* Line total summary */}
                       <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end text-sm text-slate-500 font-bold">
                          Line Total: <span className="text-slate-900 ml-2 font-black">₹{product ? (item.quantity * item.price).toLocaleString() : 0}</span>
                       </div>
                    </div>
                  );
                })}

                <button onClick={addItemRow} className="w-full py-5 border-2 border-dashed border-blue-200 rounded-2xl text-sm font-bold text-blue-600 hover:text-blue-700 hover:border-blue-400 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 shadow-sm">
                   <Plus size={18} /> Add Another Line Item
                </button>
              </div>

              <div className="flex justify-end pt-4"><div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-72 shadow-lg"><div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mb-1">Estimated Total Order Value</div><div className="text-3xl font-black text-white tracking-tight">₹{calculateTotal().toLocaleString()}</div></div></div>
            </div>
          )}
        </div>

        <div className="px-8 py-5 bg-white border-t border-slate-200 flex justify-between items-center flex-shrink-0 z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <button onClick={handleBack} disabled={step === 1} className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-colors ${step === 1 ? 'text-slate-400 opacity-50 cursor-not-allowed' : 'text-slate-700 bg-slate-100 hover:bg-slate-200'}`}><ArrowLeft size={16} /> Back</button>
          <button onClick={handleNext} disabled={(step === 1 && !selectedEntityId)} className="flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md">{step === 4 ? (<>Submit Order <CheckCircle size={16} /></>) : (<>Continue <ArrowRight size={16} /></>)}</button>
        </div>
      </div>
    </div>
  );
}