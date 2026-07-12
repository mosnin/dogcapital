"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ICONS = [
  { href: "/", label: "Home.exe", icon: "🏠" },
  { href: "/about", label: "About Us.txt", icon: "📄" },
  { href: "/leadership", label: "Leadership.exe", icon: "🐕" },
  { href: "/get-started", label: "Get Started.wiz", icon: "🚀" },
];

export default function DesktopIcons() {
  const pathname = usePathname();

  return (
    <nav className="desktop-icons" aria-label="Desktop shortcuts">
      {ICONS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="desktop-icon"
          data-active={pathname === item.href}
        >
          <span className="icon-glyph">{item.icon}</span>
          <span className="icon-label">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
