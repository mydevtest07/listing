"use client";

import { Suspense, useEffect, useId, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, LayoutGrid, LogOut, MapPin, Menu, User, X } from "lucide-react";
import LoginDialog from "@/src/components/auth/LoginDialog";
import ListingSearchBar from "@/src/components/listings/ListingSearchBar";
import {
  clearDemoUserMobile,
  getDemoUserMobile,
} from "@/src/lib/demo-auth";

const LOGO_SRC = "/assets/global/svg/infind-logo.svg";

const NAV_LINKS = [
  { href: "/categories", label: "Categories" },
  { href: "/become-a-partner", label: "Become a Partner" },
] as const;

export default function Header() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [pendingDestination, setPendingDestination] = useState<string | null>(null);
  const [loggedInMobile, setLoggedInMobile] = useState<string | null>(null);
  const menuId = useId();

  useEffect(() => {
    const syncSession = () => setLoggedInMobile(getDemoUserMobile());
    syncSession();
    window.addEventListener("iinfind:auth-change", syncSession);
    window.addEventListener("storage", syncSession);
    return () => {
      window.removeEventListener("iinfind:auth-change", syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, []);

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

  const handleAuthClick = () => {
    closeMenu();
    if (loggedInMobile) {
      clearDemoUserMobile();
      setLoggedInMobile(null);
    } else {
      setPendingDestination(null);
      setIsLoginOpen(true);
    }
  };

  const handleFreeListingClick = () => {
    closeMenu();
    if (loggedInMobile) {
      router.push("/add-listing");
      return;
    }
    setPendingDestination("/add-listing");
    setIsLoginOpen(true);
  };

  return (
    <>
    <header className="relative z-50 w-full border-b border-secondary/8 bg-header font-sans">
      <div className="mx-auto flex w-full max-w-[full] flex-col gap-3 px-5 py-3 sm:px-6 md:px-8 lg:h-[72px] lg:flex-row lg:items-center lg:gap-5 lg:py-0 xl:gap-6 xl:px-5">
        <div className="flex min-w-0 items-center justify-between gap-3 lg:contents">
          <div className="flex min-w-0 items-center gap-4 lg:gap-5">
            <Logo onNavigate={closeMenu} />
            <LocationDetect className="hidden sm:inline-flex" />
          </div>
          <button
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-[10px] text-secondary transition-colors duration-200 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:hidden"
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

        <div className="min-w-0 flex-1">
          <Suspense fallback={<div className="h-11 w-full rounded-full bg-[#f3f6f5]" />}>
            <HeaderSearch />
          </Suspense>
        </div>

        <div className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-4">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-3 xl:gap-3">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="whitespace-nowrap text-sm font-medium text-secondary transition-colors duration-200 hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <CtaButton
              variant="outline"
              onClick={handleFreeListingClick}
              icon={<LayoutGrid className="size-4 shrink-0" strokeWidth={1.8} />}
            >
              Free listing
            </CtaButton>
            <CtaButton
              variant="dark"
              onClick={handleAuthClick}
              icon={loggedInMobile
                ? <LogOut className="size-4 shrink-0" strokeWidth={1.8} />
                : <User className="size-4 shrink-0" strokeWidth={1.8} />}
            >
              {loggedInMobile ? "Logout" : "Login"}
            </CtaButton>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="fixed inset-0 top-[132px] z-40 lg:hidden">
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
                <CtaButton
                  variant="outline"
                  fullWidth
                  onClick={handleFreeListingClick}
                  icon={<LayoutGrid className="size-4 shrink-0" strokeWidth={1.8} />}
                >
                  Free listing
                </CtaButton>
                <CtaButton
                  variant="dark"
                  fullWidth
                  onClick={handleAuthClick}
                  icon={loggedInMobile
                    ? <LogOut className="size-4 shrink-0" strokeWidth={1.8} />
                    : <User className="size-4 shrink-0" strokeWidth={1.8} />}
                >
                  {loggedInMobile ? "Logout" : "Login"}
                </CtaButton>
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
    <LoginDialog
      open={isLoginOpen}
      onClose={() => setIsLoginOpen(false)}
      onAuthenticated={(mobile) => {
        setLoggedInMobile(mobile);
        setIsLoginOpen(false);
        if (pendingDestination) router.push(pendingDestination);
        setPendingDestination(null);
      }}
    />
    </>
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
        <span className="inline-flex h-9 w-[108px] items-center lg:h-10 lg:w-[120px]">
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

type CtaButtonProps = {
  variant: "outline" | "dark";
  children: ReactNode;
  icon?: ReactNode;
  fullWidth?: boolean;
  onClick?: () => void;
};

function CtaButton({
  variant,
  children,
  icon,
  fullWidth,
  onClick,
}: CtaButtonProps) {
  const baseClassName =
    "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[8px] px-3.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-header";
  const variantClassName =
    variant === "outline"
      ? "border border-[#d5dfdd] bg-white text-secondary hover:border-secondary/25"
      : "bg-secondary text-white hover:bg-[#042e2b]";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClassName} ${variantClassName} ${fullWidth ? "w-full" : ""}`}
    >
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      {children}
    </button>
  );
}

function LocationDetect({ className = "" }: { className?: string }) {
  const [label, setLabel] = useState("Chandigarh");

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
      className={`items-center gap-2 text-left ${className}`}
    >
      <MapPin className="size-[18px] shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
      <span className="min-w-0">
        <span className="block text-[11px] leading-none text-secondary/45">Your location</span>
        <span className="mt-0.5 flex items-center gap-0.5 text-sm font-semibold leading-none text-secondary">
          <span className="truncate">{label}</span>
          <ChevronDown className="size-3.5 shrink-0 text-secondary/70" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

function HeaderSearch() {
  const searchParams = useSearchParams();

  return (
    <ListingSearchBar
      variant="header"
      action="/categories"
      defaultQuery={searchParams.get("q") ?? ""}
      defaultLocation={searchParams.get("location") ?? ""}
      queryPlaceholder="What are you looking for?"
    />
  );
}
