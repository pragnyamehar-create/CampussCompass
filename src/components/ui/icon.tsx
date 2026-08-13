import React from "react";
import Sparkles from "lucide-react/dist/esm/icons/sparkles";
import Users from "lucide-react/dist/esm/icons/users";
import Calendar from "lucide-react/dist/esm/icons/calendar";
import Activity from "lucide-react/dist/esm/icons/activity";
import Star from "lucide-react/dist/esm/icons/star";
import Check from "lucide-react/dist/esm/icons/check";
import Minus from "lucide-react/dist/esm/icons/minus";
import Plus from "lucide-react/dist/esm/icons/plus";

const ICON_MAP: Record<string, React.FC<any>> = {
  sparkle: Sparkles,
  "club-management": Users,
  "event-planning": Calendar,
  "digital-interaction": Activity,
  star: Star,
  check: Check,
  minus: Minus,
  plus: Plus,
};

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export function Icon({ name, className = "", size = 24 }: IconProps) {
  const IconComponent = ICON_MAP[name] || Star;
  return <IconComponent className={className} size={size} />;
}
