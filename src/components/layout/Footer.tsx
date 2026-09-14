import Image from "next/image";
import Link from "next/link";

const LOGO_SRC = "/assets/global/svg/infind-logo.svg";

const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help/FAQ", href: "/help" },
      { label: "Report Issue", href: "/report-issue" },
      { label: "Blogs", href: "/blogs" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="mt-auto w-full px-4 pb-4 pt-10 sm:px-5 sm:pb-5 sm:pt-12">
      <div className="overflow-hidden rounded-[16px] shadow-[0_8px_28px_rgba(6,60,56,0.06)] sm:rounded-[20px]">
        <div className="bg-[#f4f4f4] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-6 md:px-8 lg:px-10 xl:px-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(240px,1.45fr)_repeat(3,minmax(0,1fr))] lg:gap-10 xl:gap-14">
            <div className="max-w-md">
              <Link href="/" className="inline-flex items-center" aria-label="iinfind home">
                <Image
                  src={LOGO_SRC}
                  alt="iinfind"
                  width={136}
                  height={46}
                  unoptimized
                  className="h-10 w-auto sm:h-[46px]"
                />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-secondary/60 sm:text-[15px]">
                Discover trusted local services, professionals and essential places near you —
                all in one simple directory.
              </p>
            </div>

            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h2 className="text-[15px] font-bold text-secondary sm:text-base">
                  {column.title}
                </h2>
                <span
                  className="mt-2.5 block h-[3px] w-11 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <ul className="mt-5 space-y-3.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-sm text-secondary/70 transition-colors hover:text-primary sm:text-[15px]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#081226] px-4 py-4 text-center sm:py-5">
          <p className="text-sm text-white/90">Copyrights 2026. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
