"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home.exe", icon: "🏠" },
  { href: "/about", label: "AboutUs.txt", icon: "📄" },
  { href: "/leadership", label: "Leadership.exe", icon: "🐕" },
  { href: "/get-started", label: "GetStarted.wiz", icon: "🚀" },
];

function useClock() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 1000 * 15);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function Taskbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const time = useClock();
  const pathname = usePathname();
  const activeLabel =
    NAV_ITEMS.find((item) => item.href === pathname)?.label ?? "Home.exe";

  return (
    <>
      {menuOpen && (
        <div className="start-menu" role="menu">
          <div className="start-menu-banner">$DOG CAPITAL 98</div>
          <div className="start-menu-items">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span className="icon-glyph">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            <a href="tel:18006767676">
              <span className="icon-glyph">☎️</span>
              Call 1-800-676-7676
            </a>
            <a href="https://flap.sh" target="_blank" rel="noreferrer">
              <span className="icon-glyph">🪙</span>
              $DOG Coin on flap.sh
            </a>
          </div>
        </div>
      )}
      <div className="taskbar">
        <button
          type="button"
          className={`win-button start-button${menuOpen ? " active" : ""}`}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="start-flag">🐾</span>
          <span>Start</span>
        </button>
        <div className="taskbar-sep" />
        <div className="taskbar-item bevel-in active">
          <span>🐕</span>
          {activeLabel}
        </div>
        <div className="taskbar-clock bevel-in">{time ?? "--:--"}</div>
      </div>
    </>
  );
}
