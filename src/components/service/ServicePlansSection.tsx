import type { ListingPlan } from "@/src/types/catalog";

export default function ServicePlansSection({
  plans,
  phone,
}: {
  plans: ListingPlan[];
  phone: string;
}) {
  if (plans.length === 0) return null;

  return (
    <section id="plans" className="mt-12 scroll-mt-16">
      <h2 className="text-2xl font-bold text-secondary">Plans & Packages</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className="rounded-[16px] border border-secondary/10 bg-white p-5 shadow-[0_8px_20px_rgba(6,60,56,0.04)]"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              {plan.category}
            </p>
            <div className="mt-2 flex items-end justify-between gap-3">
              <h3 className="font-bold text-secondary">{plan.name}</h3>
              <p className="shrink-0 text-2xl font-bold text-secondary">
                ₹{plan.price}
                {plan.billingLabel ? (
                  <span className="text-xs font-normal text-secondary/50">
                    {plan.billingLabel}
                  </span>
                ) : null}
              </p>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              {plan.validity ? <PlanFact label="Validity" value={plan.validity} /> : null}
              {plan.speed ? <PlanFact label="Speed" value={plan.speed} /> : null}
              {plan.data ? <PlanFact label="Data" value={plan.data} /> : null}
              {plan.calls ? <PlanFact label="Calls" value={plan.calls} /> : null}
              {plan.sms ? <PlanFact label="SMS" value={plan.sms} /> : null}
            </dl>
            {plan.benefits.length > 0 ? (
              <ul className="mt-4 space-y-1.5 text-sm text-secondary/65">
                {plan.benefits.map((benefit) => (
                  <li key={benefit}>• {benefit}</li>
                ))}
              </ul>
            ) : null}
            <a
              href={plan.href ?? `tel:${phone}`}
              target={plan.href ? "_blank" : undefined}
              rel={plan.href ? "noreferrer" : undefined}
              className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-[9px] border border-primary text-sm font-semibold text-primary hover:bg-primary/10"
            >
              View Plan
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function PlanFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-secondary/45">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium text-secondary">{value}</dd>
    </div>
  );
}
