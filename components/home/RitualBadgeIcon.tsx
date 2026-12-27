import {
  Baby,
  BadgeIndianRupee,
  Eye,
  Flag,
  Flame,
  Orbit,
  Scale,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import type { RitualIconKey } from "@/data/havanPujaContent";

export function RitualLotusIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 5c-2.6 3.5-3.9 7.2-3.7 10.7 1.2-.8 2.5-1.2 3.7-1.2s2.5.4 3.7 1.2C19.9 12.2 18.6 8.5 16 5zm-6.4 4.1c-1.5 3.6-1.5 7.4-.1 10.5 1.3-1.4 2.7-2.3 4.2-2.7-1.2-3-2.5-5.6-4.1-7.8zm12.8 0c-1.6 2.2-2.9 4.8-4.1 7.8 1.5.4 2.9 1.3 4.2 2.7 1.4-3.1 1.4-6.9-.1-10.5zM5.2 14.5c.3 3.8 2.4 7.1 5.9 9 .6-1.6 1.7-2.9 3.1-3.8-2.9-2.2-5.9-3.9-9-5.2zm21.6 0c-3.1 1.3-6.1 3-9 5.2 1.4.9 2.5 2.2 3.1 3.8 3.5-1.9 5.6-5.2 5.9-9zM8.5 25.2c2.3.9 4.9 1.3 7.5 1.3s5.2-.4 7.5-1.3c-1.9-1.7-4.6-2.7-7.5-2.7s-5.6 1-7.5 2.7z" />
    </svg>
  );
}

export function SacredRitualArrowIcon({
  className = "w-3.5 h-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 12H18.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M12.5 5.5L20 12L12.5 18.5L15.2 12L12.5 5.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Traditional tiered Havan Kund (Yajna Vedi) with rising Agni flame */
export function HavanKundIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3c1.6 2 2.6 3.6 2.6 5.2a2.6 2.6 0 1 1-5.2 0c0-1.1.5-2.2 1.3-3.2.2 1 .7 1.5 1.3 1.8-.3-1.3-.3-2.5 0-3.8Z" />
      <path d="M5 13h14" />
      <path d="M6.5 13l1 3.2h9l1-3.2" />
      <path d="M4.5 19.5h15" />
      <path d="M7.5 16.2L6.5 19.5" />
      <path d="M16.5 16.2l1 3.3" />
    </svg>
  );
}

export function RitualBadgeIcon({
  iconKey,
  isSelected,
}: {
  iconKey: RitualIconKey;
  isSelected: boolean;
}) {
  const cls = `w-4 h-4 ${isSelected ? "text-gold-light" : "text-white"}`;
  switch (iconKey) {
    case "flame":
      return <Flame className={cls} />;
    case "mahavishesh":
      return <HavanKundIcon className={cls} />;
    case "shield":
    case "protection":
      return <ShieldCheck className={cls} />;
    case "rupee":
      return <BadgeIndianRupee className={cls} />;
    case "lotus":
      return <RitualLotusIcon className={cls} />;
    case "eye":
      return <Eye className={cls} />;
    case "growth":
      return <TrendingUp className={cls} />;
    case "flag":
      return <Flag className={cls} />;
    case "scale":
      return <Scale className={cls} />;
    case "kundli":
      return <Orbit className={cls} />;
    case "santan":
      return <Baby className={cls} />;
  }
}
