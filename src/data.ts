import { InternetPackage, FeatureItem, Testimonial } from "./types";

export const packagesData: InternetPackage[] = [
  {
    id: "plan-5mbps",
    speed: 5,
    price: 1000,
    billing: "Monthly / Unlimited",
    badge: "Budget Friendly",
    type: "home",
    features: [
      "Unlimited Data Usage",
      "Suitable for 1-2 devices",
      "Social Media & Browsing",
      "Standard SD Streaming",
      "24/7 Telephone Support",
      "Free Installation (T&C Apply)"
    ]
  },
  {
    id: "plan-10mbps",
    speed: 10,
    price: 1500,
    billing: "Monthly / Unlimited",
    badge: "Eco Choice",
    type: "home",
    features: [
      "Unlimited Data Usage",
      "Suitable for 2-3 devices",
      "Good for Remote Work",
      "Sleek HD Streaming",
      "24/7 Support Line",
      "Free Router Configuration"
    ]
  },
  {
    id: "plan-15mbps",
    speed: 15,
    price: 2000,
    billing: "Monthly / Unlimited",
    badge: "Family Lite",
    type: "family",
    features: [
      "Unlimited Data Usage",
      "Suitable for 3-4 devices",
      "Full HD Streaming & Zoom",
      "Fast Downloads/Uploads",
      "Customer Care Hotline",
      "Free Fiber Installation"
    ]
  },
  {
    id: "plan-20mbps",
    speed: 20,
    price: 2500,
    billing: "Monthly / Unlimited",
    badge: "Best Value / Most Popular",
    type: "family",
    features: [
      "Unlimited Data Usage",
      "Suitable for 4-6 devices",
      "Perfect for 4K Streaming",
      "Seamless Video Conferencing",
      "Priority Customer Support",
      "Free Gigabit Router Provided"
    ]
  },
  {
    id: "plan-30mbps",
    speed: 30,
    price: 3500,
    billing: "Monthly / Unlimited",
    badge: "Gaming Pick",
    type: "gaming",
    features: [
      "Unlimited Data Usage",
      "Optimized for Low-Latency Gaming",
      "Multiple 4K Video Streams",
      "Superfast Large File Downloads",
      "Dedicated Client Dashboard",
      "Free Fiber Drop & Premium Router"
    ]
  },
  {
    id: "plan-40mbps",
    speed: 40,
    price: 4000,
    billing: "Monthly / Unlimited",
    badge: "Pro Office",
    type: "business",
    features: [
      "Unlimited Data Usage",
      "Best for 7-10 devices",
      "Symmetrical Speed Profile",
      "Excellent for Server Backups",
      "Dedicated Support Priority",
      "Double Shielded Fiber Cable"
    ]
  },
  {
    id: "plan-50mbps",
    speed: 50,
    price: 5000,
    billing: "Monthly / Unlimited",
    badge: "Enterprise Ultimate",
    type: "business",
    features: [
      "Unlimited Data Usage",
      "Unlimited Connected Devices",
      "Dedicated Symmetrical Bandwidth",
      "99.9% Assured Connection Uptime",
      "Dedicated Enterprise Account Manager",
      "Ultra-Low Ping Premium Route"
    ]
  }
];

export const featuresData: FeatureItem[] = [
  {
    id: "feat-1",
    title: "Screaming Speeds",
    description: "Experience lag-free online gaming, instant 4K bufferless streaming, and super-fast file downloads.",
    iconName: "zap"
  },
  {
    id: "feat-2",
    title: "100% Truly Unlimited",
    description: "No data caps, no speed throttling, and no hidden fair-use policies. Experience real freedom.",
    iconName: "infinity"
  },
  {
    id: "feat-3",
    title: "Rock Solid Stability",
    description: "Our world-class fiber and wireless network infrastructure ensures an incredible 99.9% uptime record.",
    iconName: "shield"
  },
  {
    id: "feat-4",
    title: "Affordable Pricing",
    description: "High performance broadband curated for Kenyan households & businesses without breaking the bank.",
    iconName: "coins"
  },
  {
    id: "feat-5",
    title: "Prompt Local Support",
    description: "Our dedicated network engineers are always on standby to resolve any issues within record times.",
    iconName: "headset"
  },
  {
    id: "feat-6",
    title: "Free Visual Installation",
    description: "Get connected swiftly with neat fiber setups, complete coverage, and optimization by technical professionals.",
    iconName: "wrench"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    name: "Dennis Omanga",
    location: "Machaakos, Tala",
    rating: 5,
    comment: "Instant Net Ltd changed everything for my remote dev job. The 20 mbps plan is incredibly consistent, and their support is amazingly responsive if there's any power outage in the region.",
    packageUsed: "20 mbps Plan"
  },
  {
    id: "test-2",
    name: "Beatrice Wambui",
    location: "Machaakos, kangundo",
    rating: 5,
    comment: "Perfect ISP for families! We stream movies on three screens simultaneously on the 15 mbps plan, and it doesn't stutter even once. Also, paying via M-Pesa is seamless.",
    packageUsed: "15 mbps Plan"
  },
  {
    id: "test-3",
    name: "Michael Kiptoo",
    location: "Machaakos, Katine",
    rating: 5,
    comment: "I am a competitive online gamer, and ping is everything to me. Selected their 30 mbps package, and I average 15-20ms pings on local servers. Definitely recommended!",
    packageUsed: "30 mbps Plan"
  }
];

export const companyHighlights = [
  { value: "99.9%", label: "Uptime Guaranteed" },
  { value: "15K+", label: "Active Home & Business Clients" },
  { value: "50+", label: "Suburbs and Estates Covered" },
  { value: "24/7", label: "Prompt Expert Support Line" }
];
