"use client";

export default function ShareButton({
  title,
  variant = "inline",
}: {
  title: string;
  variant?: "inline" | "stacked";
}) {
  const onShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }

      await navigator.clipboard.writeText(url);
    } catch {
      // User cancelled share or clipboard is unavailable.
    }
  };

  return (
    <button
      type="button"
      onClick={() => {
        void onShare();
      }}
      className={
        variant === "stacked"
          ? "inline-flex flex-col items-center gap-1 text-xs font-medium text-secondary/70 hover:text-primary"
          : "inline-flex items-center gap-2 text-sm font-medium text-secondary/70 hover:text-primary"
      }
    >
      <svg viewBox="0 0 24 24" className={variant === "stacked" ? "size-5" : "size-4"} fill="none" aria-hidden="true">
        <circle cx="6" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="18" cy="6.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="18" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
        <path d="m8 11 8-3.8M8 13l8 3.8" stroke="currentColor" strokeWidth="1.7" />
      </svg>
      Share
    </button>
  );
}
