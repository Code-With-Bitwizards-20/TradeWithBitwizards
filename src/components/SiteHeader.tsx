"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Mail, Menu, MessageCircle, Radio, X } from "lucide-react";
import { getVisibleNavigation, siteConfig } from "@/config/site";
import { BrandMark } from "@/components/BrandMark";
import { SocialLinks } from "@/components/SocialLinks";

export function SiteHeader() {
  const pathname = usePathname();
  const navItems = getVisibleNavigation();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [desktopDropdown, setDesktopDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerPanelRef = useRef<HTMLElement>(null);
  const prevOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body scroll lock & focus management
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      if (prevOpenRef.current) {
        menuButtonRef.current?.focus();
      }
    }
    prevOpenRef.current = drawerOpen;
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // Escape key & modal focus trap inside mobile drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setDesktopDropdown(null);
        return;
      }

      if (e.key === "Tab" && drawerOpen && drawerPanelRef.current) {
        const focusables = drawerPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass-premium border-x-0 border-t-0 border-b border-white/12"
            : "border-b border-white/[0.08] bg-navy-950/75 backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile Trigger + Primary Logo */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="glass-light inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-100 transition-colors hover:border-gold-500/50 hover:text-gold-300 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <BrandMark />
          </div>

          {/* Center: Floating Liquid Glass Desktop Pill Nav */}
          <nav
            aria-label="Main navigation"
            className="glass-light hidden items-center gap-1 rounded-full px-2 py-1.5 lg:flex"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              if (item.children && item.children.length > 0) {
                const isOpen = desktopDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setDesktopDropdown(item.label)}
                    onMouseLeave={() => setDesktopDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setDesktopDropdown(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-all xl:px-3.5 xl:text-sm ${
                        active
                          ? "border border-gold-500/40 bg-gold-500/15 text-gold-300"
                          : "border border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-slate-100"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="glass-premium absolute left-0 top-full mt-2 w-72 rounded-2xl p-2"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setDesktopDropdown(null)}
                              className={`block rounded-xl p-3 transition-colors ${
                                isActive(child.href)
                                  ? "bg-gold-500/15 text-gold-300"
                                  : "text-slate-200 hover:bg-white/[0.06]"
                              }`}
                            >
                              <div className="text-sm font-medium">{child.label}</div>
                              <div className="mt-0.5 text-xs text-slate-400">
                                {child.description}
                              </div>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-all xl:px-3.5 xl:text-sm ${
                    active
                      ? "border border-gold-500/40 bg-gold-500/15 text-gold-300"
                      : "border border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Action Buttons */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={siteConfig.contact.whatsappChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-500/40 bg-emerald-500/12 px-3.5 py-1.5 text-xs font-semibold text-emerald-500 transition-colors hover:border-emerald-500/65 hover:bg-emerald-500/20 xl:inline-flex"
            >
              <Radio className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Free Signals
            </a>
            <Link
              href="/signals"
              className="btn-gold-metallic inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all active:scale-[0.98] sm:text-sm"
            >
              Join VIP
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Liquid Glass Slide-In Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.aside
              ref={drawerPanelRef}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="glass-premium relative flex h-full w-80 max-w-[88vw] flex-col rounded-none border-y-0 border-l-0 border-r border-white/15"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
                <BrandMark />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="glass-light inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-200 transition-colors hover:border-gold-500/45 hover:text-gold-300"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="Mobile navigation links"
                className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
              >
                {navItems.map((item) => {
                  const active = isActive(item.href);
                  if (item.children && item.children.length > 0) {
                    const expanded = openAccordion === item.label;
                    return (
                      <div key={item.label} className="rounded-xl">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenAccordion(expanded ? null : item.label)
                          }
                          aria-expanded={expanded}
                          className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                            active
                              ? "bg-white/[0.07] text-gold-300"
                              : "text-slate-200 hover:bg-white/[0.05]"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              expanded ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pl-3"
                            >
                              <div className="space-y-1 border-l border-white/12 py-1 pl-3">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    onClick={() => setDrawerOpen(false)}
                                    className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                                      isActive(child.href)
                                        ? "bg-gold-500/15 text-gold-300"
                                        : "text-slate-300 hover:bg-white/[0.05] hover:text-slate-100"
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-white/[0.07] text-gold-300"
                          : "text-slate-200 hover:bg-white/[0.05]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <div className="px-2 pt-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-gold-300">
                    Follow Us
                  </p>
                  <SocialLinks variant="icons" />
                </div>
              </nav>

              <div className="space-y-2 border-t border-white/10 p-4">
                <Link
                  href="/signals"
                  onClick={() => setDrawerOpen(false)}
                  className="btn-gold-metallic flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
                >
                  Join VIP Group
                </Link>
                <a
                  href={siteConfig.contact.whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-500"
                >
                  <Radio className="h-4 w-4" aria-hidden="true" />
                  Free Signals Channel
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-gold-500/35 bg-gold-500/12 px-3 py-2 text-xs font-medium text-gold-300"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="glass-light flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-200"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
