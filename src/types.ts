export interface InternetPackage {
  id: string;
  speed: number; // in mbps
  price: number; // in KES
  billing: string; // e.g. "Monthly"
  badge?: string; // e.g. "Popular", "Best Value"
  type: "home" | "family" | "business" | "gaming";
  features: string[];
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  packageUsed: string;
}
