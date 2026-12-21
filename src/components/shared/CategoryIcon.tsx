import {
  Activity,
  AppWindow,
  Cloud,
  Cpu,
  CreditCard,
  DollarSign,
  GraduationCap,
  Handshake,
  HeartPulse,
  Layers,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";
import type { IndustryIconKey } from "@/data/industries";
import type { ModelIconKey } from "@/data/models";

export type CategoryIconName = ServiceIconKey | IndustryIconKey | ModelIconKey;

const ICON_MAP: Record<CategoryIconName, LucideIcon> = {
  "app-window": AppWindow,
  smartphone: Smartphone,
  cloud: Cloud,
  cpu: Cpu,
  "shield-check": ShieldCheck,
  "refresh-cw": RefreshCw,
  activity: Activity,
  "credit-card": CreditCard,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  "shopping-bag": ShoppingBag,
  truck: Truck,
  layers: Layers,
  "dollar-sign": DollarSign,
  users: Users,
  wrench: Wrench,
  rocket: Rocket,
  handshake: Handshake,
};

interface CategoryIconProps {
  name: CategoryIconName;
  className?: string;
  strokeWidth?: number;
}

export function CategoryIcon({
  name,
  className = "h-4 w-4",
  strokeWidth = 1.65,
}: CategoryIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
