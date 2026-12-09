import {
  Bell,
  Ellipsis,
  Eye,
  Frown,
  Hourglass,
  Meh,
  Repeat,
  Shuffle,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { Trigger } from "@/lib/types";

/** One icon per pickup trigger (replaces the old emoji). */
export const TRIGGER_ICON: Record<Trigger, LucideIcon> = {
  Boredom: Meh,
  "Task switch": Shuffle,
  Notification: Bell,
  Waiting: Hourglass,
  Habit: Repeat,
  "Quick check": Eye,
  Stress: Frown,
  "Focus break": Target,
  Other: Ellipsis,
};
