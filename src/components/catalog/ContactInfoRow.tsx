import type { ReactNode } from "react";

type ContactInfoRowProps = {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  labelClassName?: string;
  iconClassName?: string;
};

export default function ContactInfoRow({
  icon,
  label,
  children,
  labelClassName = "text-secondary/80",
  iconClassName = "bg-primary/10 text-primary",
}: ContactInfoRowProps) {
  return (
    <li className="flex items-start gap-3">
      <span className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full ${iconClassName}`}>
        {icon}
      </span>
      <div className="min-w-0">
        <p className={`text-xs font-semibold ${labelClassName}`}>{label}</p>
        <div className="mt-0.5 text-[15px] font-medium text-secondary">{children}</div>
      </div>
    </li>
  );
}
