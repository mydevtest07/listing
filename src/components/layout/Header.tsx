"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu, PlusSquare, User, X } from "lucide-react";

const LOGO_SRC = "/assets/global/svg/infind-logo.svg";

const NAV_LINKS = [
  { href: "/categories", label: "Categories" },
  { href: "/bookings", label: "Bookings" },
  { href: "/become-a-partner", label: "Become a Partner" },
  { href: "/about-us", label: "About Us" },
] as const;

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setIsMenuOpen(false);
      }
    };

    document.body.classList.add("overflow-hidden");
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="relative z-50 w-full bg-header font-sans">
      <div className="mx-auto flex h-[73px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Logo onNavigate={closeMenu} />
          <LocationDetect className="hidden md:inline-flex" />
        </div>

        <div className="hidden items-center lg:flex lg:gap-6 xl:gap-10">
          <nav aria-label="Primary">
            <ul className="flex items-center lg:gap-5 xl:gap-8">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="whitespace-nowrap text-[15px] font-medium text-secondary transition-colors duration-200 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <CtaLink href="/free-listing" variant="primary" icon={<PlusSquare className="size-5 shrink-0" strokeWidth={1.8} />}>
              Free Listing
            </CtaLink>
            <CtaLink href="/login" variant="secondary" icon={<User className="size-5 shrink-0" strokeWidth={1.7} />}>
              Login/Sign Up
            </CtaLink>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-[10px] text-secondary transition-colors duration-200 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? (
            <X className="size-6" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Menu className="size-6" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>

      {isMenuOpen ? (
        <div className="fixed inset-0 top-[88px] z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-secondary/30 backdrop-blur-[2px]"
            onClick={closeMenu}
          />

          <div
            id={menuId}
            className="absolute inset-x-0 top-0 origin-top bg-header shadow-[0_20px_48px_rgba(6,60,56,0.12)]"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex max-h-[calc(100vh-88px)] w-full max-w-[1440px] flex-col overflow-y-auto px-5 py-6 sm:px-6 md:px-8"
            >
              <LocationDetect className="mb-4 inline-flex w-full md:hidden" />

              <ul className="flex flex-col">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="flex items-center border-b border-secondary/10 py-[18px] text-base font-medium text-secondary transition-colors duration-200 hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 pt-6">
                <CtaLink
                  href="/free-listing"
                  variant="primary"
                  fullWidth
                  onClick={closeMenu}
                  icon={<PlusSquare className="size-5 shrink-0" strokeWidth={1.8} />}
                >
                  Free Listing
                </CtaLink>
                <CtaLink
                  href="/login"
                  variant="secondary"
                  fullWidth
                  onClick={closeMenu}
                  icon={<User className="size-5 shrink-0" strokeWidth={1.7} />}
                >
                  Login/Sign Up
                </CtaLink>
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Logo({ onNavigate }: { onNavigate: () => void }) {
  const [hasLogoError, setHasLogoError] = useState(false);

  return (
    <Link
      href="/"
      className="relative z-10 flex shrink-0 items-center"
      aria-label="Iinfind home"
      onClick={onNavigate}
    >
      {hasLogoError ? (
        <span className="text-[1.375rem] font-medium tracking-tight">
          <span className="text-primary">iin</span>
          <span className="text-secondary">find</span>
        </span>
      ) : (
        <span className="inline-flex h-10 w-[118px] items-center md:h-[46px] md:w-[136px]">
          <Image
            src={LOGO_SRC}
            alt="Iinfind"
            width={136}
            height={46}
            preload
            unoptimized
            className="h-full w-auto"
            onError={() => setHasLogoError(true)}
          />
        </span>
      )}
    </Link>
  );
}

type CtaLinkProps = {
  href: string;
  variant: "primary" | "secondary";
  children: ReactNode;
  icon: ReactNode;
  fullWidth?: boolean;
  onClick?: () => void;
};

function CtaLink({ href, variant, children, icon, fullWidth, onClick }: CtaLinkProps) {
  const baseClassName =
    "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-4 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-header xl:px-4";

  const variantClassName =
    variant === "primary"
      ? "bg-primary text-white hover:bg-primary-hover hover:shadow-[0_6px_16px_rgba(11,172,161,0.28)]"
      : "border border-primary bg-transparent text-primary hover:bg-primary/10";

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${baseClassName} ${variantClassName} ${fullWidth ? "w-full" : ""}`}
    >
      <span aria-hidden="true">{icon}</span>
      {children}
    </Link>
  );
}

function LocationDetect({ className = "" }: { className?: string }) {
  const [label, setLabel] = useState("Location Auto-detect");

  const detect = () => {
    if (!navigator.geolocation) {
      setLabel("Chandigarh");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => setLabel("Chandigarh"),
      () => setLabel("Chandigarh"),
    );
  };

  return (
    <button
      type="button"
      onClick={detect}
      className={`h-10 items-center gap-2 rounded-[10px] border border-secondary/15 bg-white px-3 text-[13px] font-medium text-secondary/80 transition-colors hover:border-primary/40 hover:text-primary ${className}`}
    >
      <MapPin className="size-4 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
      <span className="truncate">{label}</span>
    </button>
  );
}
