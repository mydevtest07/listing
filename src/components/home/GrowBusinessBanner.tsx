import Link from "next/link";

export default function GrowBusinessBanner() {
  return (
    <aside className="mt-8 overflow-hidden rounded-[20px] bg-secondary px-6 py-6 text-white sm:mt-10 sm:px-8 sm:py-7 lg:px-10">
      <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex w-full flex-col items-center gap-6 sm:flex-row sm:items-center lg:w-auto lg:flex-1">
          <StorefrontIllustration />
          <div className="max-w-2xl text-center sm:text-left">
            <h2 className="text-2xl font-bold leading-tight sm:text-[28px]">
              Grow Your Business with Local Serve
            </h2>
            <p className="mt-2 text-sm text-white/80 sm:text-base">
              Get discovered by thousands of customers in Chandigarh
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2">
              {["Free Listing", "Reach Local Customers", "Increase Business Growth"].map(
                (item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-white">
                      <svg
                        viewBox="0 0 24 24"
                        className="size-3"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 12.5 9.5 17 19 7.5"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <Link
          href="/free-listing"
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-secondary transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          List your Business Free
          <svg
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </aside>
  );
}

function StorefrontIllustration() {
  return (
    <svg
      viewBox="0 0 88 88"
      className="size-[88px] shrink-0"
      aria-hidden="true"
    >
      <rect x="10" y="34" width="68" height="44" rx="6" fill="#f4efe6" />
      <path d="M8 38h72l-6-16H14L8 38Z" fill="#0baca1" />
      <rect x="14" y="22" width="60" height="8" rx="2" fill="#f4b942" />
      <rect x="20" y="48" width="18" height="30" rx="3" fill="#7c4a1e" />
      <rect x="46" y="50" width="22" height="16" rx="3" fill="#8fd3ee" />
      <circle cx="34" cy="64" r="2" fill="#f4b942" />
      <rect x="38" y="12" width="12" height="10" rx="2" fill="#dc2626" />
    </svg>
  );
}
