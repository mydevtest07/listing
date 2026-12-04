"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { ApiError } from "@/src/lib/api";
import { getDemoUserMobile } from "@/src/lib/demo-auth";
import { fetchListingDraft, type ApiListing } from "@/src/services/listings";

export default function AddListingDetails({ listingId }: { listingId: string }) {
  const router = useRouter();
  const [draft, setDraft] = useState<ApiListing | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getDemoUserMobile()) {
      router.replace(
        `/login?next=${encodeURIComponent(`/add-listing/${listingId}/details`)}`,
      );
      return;
    }

    let cancelled = false;
    fetchListingDraft(listingId)
      .then((value) => {
        if (!cancelled) setDraft(value);
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        if (cause instanceof ApiError && cause.status === 401) {
          setError("Your secure sign-in session is not available. Sign in again to continue.");
        } else if (cause instanceof ApiError && cause.status === 404) {
          setError("This draft was not found or is not available to your account.");
        } else {
          setError("We couldn’t load this draft. Please try again.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [listingId, router]);

  return (
    <main className="min-h-[calc(100vh-145px)] bg-[#f5fbfa] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-[960px]">
        <header className="mb-6">
          <h1 className="text-[26px] font-bold leading-tight text-[#073B3A] sm:text-[32px]">
            Complete Your Listing Details
          </h1>
          <p className="mt-1.5 text-sm text-[#073B3A]/65 sm:text-base">
            Your basic information is saved. Continue completing your listing.
          </p>
        </header>
        <div className="rounded-[12px] border border-[#dcecea] bg-white px-4 py-3.5 shadow-[0_4px_16px_rgba(7,59,58,0.04)] sm:px-5">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold sm:text-sm">
            <span className="text-[#0EAAA4]">Step 2 of 2</span>
            <span className="text-[#073B3A]/55">Complete Details</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#e7efee]">
            <div className="h-full w-full rounded-full bg-[#0EAAA4]" />
          </div>
        </div>

        {loading ? (
          <div className="mt-5 flex min-h-52 items-center justify-center rounded-[16px] border border-[#dcecea] bg-white text-sm text-[#073B3A]/65">
            <LoaderCircle className="mr-2 size-4 animate-spin" aria-hidden="true" />
            Loading saved draft…
          </div>
        ) : error ? (
          <div role="alert" className="mt-5 rounded-[16px] border border-amber-200 bg-white p-5 shadow-sm sm:p-7">
            <CircleAlert className="size-6 text-amber-600" aria-hidden="true" />
            <p className="mt-3 text-sm text-[#073B3A]">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 inline-flex min-h-10 items-center rounded-[8px] bg-[#0EAAA4] px-4 text-sm font-semibold text-white hover:bg-[#0b9892]"
            >
              Retry
            </button>
          </div>
        ) : draft ? (
          <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
            <nav aria-label="Listing sections" className="rounded-[14px] border border-[#dcecea] bg-white p-3">
              <ol className="space-y-1">
                {["Basic Information", "Location Details", "Business Details", "Photos & Media", "Additional Information", "Review & Submit"].map((item, index) => (
                  <li
                    key={item}
                    className={`flex min-h-10 items-center gap-2 rounded-[8px] px-2.5 text-xs font-medium ${index === 0 ? "bg-[#EAF9F7] text-[#0EAAA4]" : "text-[#073B3A]/60"}`}
                  >
                    <span className={`flex size-6 items-center justify-center rounded-full ${index === 0 ? "bg-[#0EAAA4] text-white" : "bg-[#f1f5f4] text-[#073B3A]/50"}`}>
                      {index === 0 ? <Check className="size-3.5" aria-hidden="true" /> : index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </nav>

            <section className="rounded-[16px] border border-[#dcecea] bg-white p-5 shadow-[0_8px_28px_rgba(7,59,58,0.06)] sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e5efed] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#0EAAA4]">Draft #{draft.id}</p>
                  <h2 className="mt-1 text-xl font-bold text-[#073B3A]">{draft.name}</h2>
                </div>
                <span className="rounded-full bg-[#EAF9F7] px-3 py-1 text-xs font-semibold capitalize text-[#0EAAA4]">
                  {draft.status}
                </span>
              </div>
              <div className="mt-5 space-y-4">
                <DraftValue label="Category" value={draft.category?.name} />
                <DraftValue label="Subcategory" value={draft.subcategory?.name} />
                <DraftValue label="Contact person" value={draft.contact_person_name} />
                <DraftValue label="Business phone" value={draft.phone} />
                <DraftValue label="Email" value={draft.email} />
                <DraftValue label="Short description" value={draft.description} />
              </div>
              <div className="mt-6 rounded-[10px] border border-[#bce9e5] bg-[#EAF9F7] p-4 text-sm leading-relaxed text-[#073B3A]/75">
                Location details, business hours, photos and category-specific information will be completed in the next form step.
              </div>
              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#e5efed] pt-5 sm:flex-row sm:justify-between">
                <Link
                  href="/add-listing"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] border border-[#0EAAA4]/50 px-5 text-sm font-semibold text-[#0EAAA4] hover:bg-[#EAF9F7]"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back to Listings
                </Link>
                <span className="inline-flex min-h-11 items-center justify-center rounded-[9px] bg-[#0EAAA4]/50 px-5 text-sm font-semibold text-white">
                  Full details form coming next
                </span>
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </main>
  );
}

function DraftValue({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-[#073B3A]/55">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-[#073B3A]">
        {value?.trim() || "Not provided"}
      </dd>
    </div>
  );
}
