import { BarChart3, Calendar, Dumbbell, Users, Settings } from "lucide-react";

export const sidebarItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: BarChart3,
  },
  {
    title: "Events",
    href: "/admin/events",
    icon: Calendar,
  },
  {
    title: "Kurse",
    href: "/admin/kurse",
    icon: Dumbbell,
    disabled: true, // Will enable later
  },
  {
    title: "Teilnehmer",
    href: "/admin/teilnehmer",
    icon: Users,
    disabled: true, // Will enable later
  },
  {
    title: "Einstellungen",
    href: "/admin/einstellungen",
    icon: Settings,
    disabled: true, // Will enable later
  },
];
