import {
    Box,
    Clock,
    CalendarCheck,
    TimerIcon,
    LayoutDashboard,
    Package,
    TriangleAlert,
    CalendarDays,
    ChartColumn,
    Users,
    Settings,
    Tag,
    Archive,
} from "lucide-react";

 
export const statsData = [
    {
        id: 1,
        Icon: Box,
        name: "Total Products",
        value: 245,
        subtitle: "View all products",
        link: "#",
        iconBg: "#dcfce7",
        iconColor: "#16a34a",
        valueColor: "#16a34a",
        subtitleColor: "#16a34a",
        borderColor: "#bbf7d0",
    },
    {
        id: 2,
        Icon: Clock,
        name: "Expiring Today",
        value: 12,
        subtitle: "View details",
        link: "#",
        iconBg: "#fff7ed",
        iconColor: "#ea580c",
        valueColor: "#ea580c",
        subtitleColor: "#ea580c",
        borderColor: "#fed7aa",
    },
    {
        id: 3,
        Icon: CalendarCheck,
        name: "Expired Items",
        value: 5,
        subtitle: "View details",
        link: "#",
        iconBg: "#fef2f2",
        iconColor: "#e48787",
        valueColor: "#dc2626",
        subtitleColor: "#dc2626",
        borderColor: "#fecaca",
    },
    {
        id: 4,
        Icon: TimerIcon,
        name: "Expiring Soon",
        value: 32,
        subtitle: "In next 7 days",
        link: "#",
        iconBg: "#eff6ff",
        iconColor: "#2563eb",
        valueColor: "#2563eb",
        subtitleColor: "#6b7280",
        borderColor: "#bfdbfe",
    },
];

 
export const navItems = [
    { id: 1, Icon: LayoutDashboard, label: "Dashboard",  badge: null,  active: true  },
    { id: 2, Icon: Package,         label: "Products",   badge: null,  active: false },
    { id: 3, Icon: TriangleAlert,   label: "Alerts",     badge: 12,    active: false },
    { id: 4, Icon: CalendarDays,    label: "Calendar",   badge: null,  active: false },
    { id: 5, Icon: ChartColumn,     label: "Reports",    badge: null,  active: false },
    { id: 6, Icon: Tag,             label: "Categories", badge: null,  active: false },
    { id: 7, Icon: Archive,         label: "Stock (Bulk)",badge: null, active: false },
    { id: 8, Icon: Users,           label: "Suppliers",  badge: null,  active: false },
    { id: 9, Icon: Settings,        label: "Settings",   badge: null,  active: false },
];

 
export const expiringSoon = [
    { id: 1, name: "Amul Milk 1L",  expiry: "Expires today",     category: "Dairy",        expiresIn: "Today",  daysLeft: 0,  unitsLeft: 2  },
    { id: 2, name: "Paneer 200g", expiry: "Expires in 2 days",      category: "Dairy",        expiresIn: "2 days", daysLeft: 2,  unitsLeft: 4  },
    { id: 3, name: "Yogurt 400g",   expiry: "Expires in 3 days",    category: "Dairy",        expiresIn: "3 days", daysLeft: 3,  unitsLeft: 6  },
    { id: 4, name: "Bread Whole Wheat", expiry: "Expires in 4 days",category: "Bakery",       expiresIn: "4 days", daysLeft: 4,  unitsLeft: 8  },
    { id: 5, name: "Apple Red 1kg",    expiry: "Expires in 5 days", category: "Fruits & Veg", expiresIn: "5 days", daysLeft: 5,  unitsLeft: 10 },
];

 
export const alertsSummary = [
    { id: 1, label: "Expiring Today",     count: 12, color: "#ea580c" },
    { id: 2, label: "Expiring in 1-3 days", count: 20, color: "#f59e0b" },
    { id: 3, label: "Expiring in 4-7 days", count: 15, color: "#f59e0b" },
    { id: 4, label: "Expired Items",      count: 5,  color: "#dc2626" },
];
 
export const categoriesData = [
    { id: 1, label: "Dairy",        percentage: 40, color: "#3b82f6" },
    { id: 2, label: "Fruits & Veg", percentage: 30, color: "#16a34a" },
    { id: 3, label: "Bakery",       percentage: 20, color: "#f59e0b" },
    { id: 4, label: "Others",       percentage: 10, color: "#8b5cf6" },
];

export const wasteStats = {
    totalWaste: "₹1,250",
    amountSaved: "₹3,400",
};
 
export const recentProducts = [
    { id: 1, name: "Cheese 200g",  category: "Dairy",        quantity: "2 Units", addedOn: "18 May 2024, 09:30 AM", status: "Active" },
    { id: 2, name: "Tomato 1kg",   category: "Fruits & Veg", quantity: "5 Units", addedOn: "18 May 2024, 09:25 AM", status: "Active" },
    { id: 3, name: "Butter 500g",  category: "Dairy",        quantity: "3 Units", addedOn: "18 May 2024, 09:20 AM", status: "Active" },
    { id: 4, name: "Spinach 250g", category: "Fruits & Veg", quantity: "7 Units", addedOn: "18 May 2024, 09:10 AM", status: "Active" },
    { id: 5, name: "Bread 400g",   category: "Bakery",       quantity: "4 Units", addedOn: "18 May 2024, 09:00 AM", status: "Expiring" },
];

 
export const expiryChartData = [
    { period: "1-5 May",   expiring: 8,  expired: 3  },
    { period: "6-10 May",  expiring: 12, expired: 5  },
    { period: "11-15 May", expiring: 10, expired: 8  },
    { period: "16-20 May", expiring: 18, expired: 4  },
    { period: "21-25 May", expiring: 25, expired: 6  },
    { period: "26-31 May", expiring: 35, expired: 3  },
];

 
export const bannerData = {
    message: "Great job! 🎉",
    subtext: `You have saved ${wasteStats.amountSaved} by managing your stock smartly.`,
    ctaLabel: "View Reports",
    ctaLink: "#",
};

export const storeInfo = {
    storeName: "Goyal Super Store",
    ownerName: "Goyal",
    role: "Owner",
    notificationCount: 5,
};

