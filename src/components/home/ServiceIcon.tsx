import {
  BriefcaseBusiness,
  Cog,
  Droplets,
  Paintbrush,
  Sparkles,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

const serviceIcons: Record<string, LucideIcon> = {
  Wrench,
  Sparkles,
  Zap,
  Droplets,
  Paintbrush,
  Cog,
};

export default function ServiceIcon({ name }: { name: string }) {
  const Icon = serviceIcons[name] ?? BriefcaseBusiness;

  return <Icon size={26} strokeWidth={1.9} aria-hidden="true" />;
}
