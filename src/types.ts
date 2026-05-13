export interface NavItem {
  title: string;
  href: string;
  description?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "Development" | "AI" | "Design" | "Marketing";
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  client: string;
  year: string;
}

export interface User {
  id: string;
  email: string;
  role: "admin" | "client" | "user";
  name: string;
}

export enum PortalMode {
  ADMIN = "admin",
  CLIENT = "client",
  PUBLIC = "public"
}
