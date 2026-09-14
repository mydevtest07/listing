type StarRatingProps = {
  value: number;
  className?: string;
  idPrefix?: string;
  starClassName?: string;
};

export default function StarRating({
  value,
  className = "",
  idPrefix = "star",
  starClassName = "size-3.5",
}: StarRatingProps) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => {
        const filled = value >= index + 1;
        const half = !filled && value >= index + 0.5;
        const gradientId = `${idPrefix}-half-${index}`;

        return (
          <svg key={index} viewBox="0 0 20 20" className={starClassName}>
            <defs>
              {half ? (
                <linearGradient id={gradientId}>
                  <stop offset="50%" stopColor="#f5b942" />
                  <stop offset="50%" stopColor="#d7d7d7" />
                </linearGradient>
              ) : null}
            </defs>
            <path
              d="M10 1.5 12.47 6.9l5.9.54-4.47 3.86 1.32 5.7L10 14.8l-5.22 2.2 1.32-5.7L1.63 7.44l5.9-.54L10 1.5Z"
              fill={filled ? "#f5b942" : half ? `url(#${gradientId})` : "#d7d7d7"}
            />
          </svg>
        );
      })}
    </span>
  );
}
