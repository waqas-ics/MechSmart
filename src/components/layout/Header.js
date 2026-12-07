"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { company, navLinks } from "@/data/site";
import Button from "@/components/ui/Button";

function isActivePath(pathname, href) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const menuButtonRef = useRef(null);
  const menuRef = useRef(null);
  const menuId = useId();

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    const frame = requestAnimationFrame(updateScroll);
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key === "Tab" && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll(
          "a[href], button",
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    menuRef.current?.querySelector("a")?.focus();
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b text-charcoal-deep transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-neutral bg-white/95 shadow-[0_8px_24px_-12px_rgba(36,36,36,0.16)] backdrop-blur-md"
          : "border-neutral/70 bg-white"
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="mx-auto flex h-[4.75rem] max-w-6xl items-center justify-between gap-4 px-4 sm:h-[5.25rem] sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-sm py-1 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          aria-label={`${company.legalName} — Home`}
        >
          <Image
            src="/images/brand/mechsmart-logo.png"
            alt={company.legalName}
            width={915}
            height={697}
            sizes="(min-width: 640px) 80px, 74px"
            priority
            className="h-14 w-auto object-contain sm:h-[3.75rem]"
          />
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-1.5 font-heading text-sm tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                  active
                    ? "font-semibold text-gold-text"
                    : "font-medium text-charcoal/85 hover:text-gold-text"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-gold transition-transform duration-200 ease-out ${
                    active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contact" size="md">
            Contact Us
          </Button>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-charcoal transition-colors duration-200 hover:bg-surface lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          aria-controls={menuId}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {open ? (
        <div
          id={menuId}
          ref={menuRef}
          className="ms-mobile-drawer border-t border-neutral/70 bg-white lg:hidden"
        >
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile">
            {navLinks.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-sm px-3 py-3 font-heading text-base transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    active
                      ? "border-l-2 border-gold bg-surface font-semibold text-charcoal-deep"
                      : "text-charcoal/85 hover:bg-surface hover:text-charcoal-deep"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Button href="/contact" className="w-full">
                Contact Us
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
