"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, FolderOpen, Zap, Mail, BarChart2 } from "lucide-react";

const links = [
  { href: "#hero", label: "Home", Icon: Home },
  { href: "#about", label: "About", Icon: User },
  { href: "#projects", label: "Projects", Icon: FolderOpen },
  { href: "#skills", label: "Skills", Icon: Zap },
  { href: "#stats", label: "Stats", Icon: BarChart2 },
  { href: "#contact", label: "Contact", Icon: Mail },
];

export default function FloatingDock() {
  const [active, setActive] = useState("#hero");
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const lastY = useRef(0);

  // Scroll-spy + auto-hide
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y > 80 && y < lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) setActive(`#${target.id}`);
      }
    }, { rootMargin: "-22% 0px -77% 0px" });

    links.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" as const }}
          className="floating-dock fixed bottom-6 z-50"
          aria-label="Main navigation"
        >
          <div
            className="glass flex items-center gap-1 px-4 py-3 rounded-2xl"
            style={{
              boxShadow: "var(--shadow)",
            }}
          >
            {links.map(({ href, label, Icon }) => {
              const isActive = active === href;
              return (
                <div key={href} className="relative group" data-magnetic>
                  {/* Tooltip */}
                  <AnimatePresence>
                    {hovered === href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.85 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.85 }}
                        transition={{ duration: 0.15 }}
                        className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[var(--action-ink)] whitespace-nowrap pointer-events-none z-50"
                        style={{
                          background: "var(--action-fill)",
                          boxShadow: "0 4px 14px color-mix(in srgb, var(--accent) 40%, transparent)",
                        }}
                      >
                        {label}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-t-4 border-t-[var(--action-end)] border-x-4 border-x-transparent" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <a
                    href={href}
                    onClick={() => setActive(href)}
                    onMouseEnter={() => setHovered(href)}
                    onMouseLeave={() => setHovered(null)}
                    aria-label={label}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95 ${
                      isActive
                        ? "text-[var(--action-ink)]"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="dock-active"
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: "var(--action-fill)",
                          boxShadow: "0 4px 16px color-mix(in srgb, var(--accent) 45%, transparent)",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                    <Icon size={18} className="relative z-10" />
                  </a>
                </div>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
