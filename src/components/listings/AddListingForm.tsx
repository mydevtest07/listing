"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, LoaderCircle, Store } from "lucide-react";
import { ApiError } from "@/src/lib/api";
import {
  getDemoUserMobile,
  subscribeDemoUserMobile,
} from "@/src/lib/demo-auth";
import { fetchCategories, type ApiCategory } from "@/src/services/categories";
import { createListingDraft } from "@/src/services/listings";

type FormValues = {
  name: string;
  categoryId: string;
  subcategoryId: string;
  contactPersonName: string;
  phone: string;
  email: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  categoryId: "",
  subcategoryId: "",
  contactPersonName: "",
  phone: "",
  email: "",
  description: "",
};

const MOBILE_PATTERN = /^[6-9]\d{9}$/;

export default function AddListingForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [requestError, setRequestError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const accountMobile = useSyncExternalStore(
    subscribeDemoUserMobile,
    getDemoUserMobile,
    () => null,
  );
  const isAuthenticated = Boolean(accountMobile);
  const submissionKey = useRef("");

  useEffect(() => {
    const accountMobile = getDemoUserMobile();
    if (!accountMobile) {
      router.replace(`/login?next=${encodeURIComponent("/add-listing")}`);
      return;
    }
  }, [accountMobile, router]);

  useEffect(() => {
    let cancelled = false;

    fetchCategories()
      .then((items) => {
        if (!cancelled) setCategories(items.filter((item) => item.status !== false && item.status !== "inactive"));
      })
      .catch(() => {
        if (!cancelled) {
          setCategoriesError("We couldn’t load listing categories. Please try again.");
        }
      })
      .finally(() => {
        if (!cancelled) setCategoriesLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const selectedCategory = categories.find(
    (category) => String(category.id) === values.categoryId,
  );
  const subcategories = selectedCategory?.subcategories ?? [];
  const descriptionLength = values.description.trim().length;

  const updateValue = (field: keyof FormValues, value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
      ...(field === "categoryId" ? { subcategoryId: "" } : {}),
    }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (field === "categoryId") {
      setErrors((current) => ({ ...current, subcategoryId: undefined }));
    }
    setRequestError("");
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = "Enter your business or listing name.";
    if (!values.categoryId) nextErrors.categoryId = "Choose a listing category.";
    if (
      values.subcategoryId &&
      !subcategories.some((subcategory) => String(subcategory.id) === values.subcategoryId)
    ) {
      nextErrors.subcategoryId = "Choose a subcategory from the selected category.";
    }
    if (!values.contactPersonName.trim()) {
      nextErrors.contactPersonName = "Enter the contact person’s name.";
    }
    if (!MOBILE_PATTERN.test(values.phone.replace(/\D/g, ""))) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (descriptionLength < 30) {
      nextErrors.description = "Description must be at least 30 characters.";
    } else if (descriptionLength > 500) {
      nextErrors.description = "Description cannot exceed 500 characters.";
    }
    return nextErrors;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setRequestError("");

    const firstInvalidField = Object.keys(nextErrors)[0] as keyof FormValues | undefined;
    if (firstInvalidField) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${fieldNames[firstInvalidField]}"]`)
        ?.focus();
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);
    if (!submissionKey.current) submissionKey.current = crypto.randomUUID();

    try {
      const draft = await createListingDraft({
        idempotency_key: submissionKey.current,
        name: values.name.trim(),
        category_id: Number(values.categoryId),
        ...(values.subcategoryId ? { subcategory_id: Number(values.subcategoryId) } : {}),
        contact_person_name: values.contactPersonName.trim(),
        phone: values.phone.replace(/\D/g, ""),
        ...(values.email.trim() ? { email: values.email.trim() } : {}),
        description: values.description.trim(),
      });
      router.push(`/add-listing/${draft.id}/details`);
    } catch (error) {
      if (error instanceof ApiError) {
        const serverErrors: FormErrors = {};
        for (const [field, messages] of Object.entries(error.errors)) {
          const formField = apiFieldToFormField[field];
          if (formField && messages[0]) serverErrors[formField] = messages[0];
        }
        setErrors(serverErrors);
        setRequestError(
          error.status === 401 || error.status === 403
            ? "Your login session could not be verified. Please sign in again before saving."
            : error.message || "We couldn’t save your draft. Please try again.",
        );
        const firstServerField = Object.keys(serverErrors)[0] as keyof FormValues | undefined;
        if (firstServerField) {
          formRef.current
            ?.querySelector<HTMLElement>(`[name="${fieldNames[firstServerField]}"]`)
            ?.focus();
        }
      } else {
        setRequestError("We couldn’t save your draft. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex min-h-[360px] max-w-4xl items-center justify-center px-5">
        <p className="text-sm text-[#073B3A]/65">Opening secure sign in…</p>
      </div>
    );
  }

  return (
    <main className="min-h-[calc(100vh-145px)] bg-[#f5fbfa] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-[960px]">
        <header className="mb-6">
          <h1 className="text-[26px] font-bold leading-tight text-[#073B3A] sm:text-[32px]">
            Add Your Free Listing
          </h1>
          <p className="mt-1.5 text-sm text-[#073B3A]/65 sm:text-base">
            Get your business discovered on iinfind.
          </p>
        </header>

        <ProgressIndicator />

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-start">
          <form
            ref={formRef}
            noValidate
            onSubmit={submit}
            className="rounded-[16px] border border-[#dcecea] bg-white p-5 shadow-[0_8px_28px_rgba(7,59,58,0.06)] sm:p-7"
          >
            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <Field
                label="Business / Listing Name"
                name="name"
                value={values.name}
                error={errors.name}
                required
                maxLength={255}
                placeholder="Enter business or listing name"
                onChange={(value) => updateValue("name", value)}
              />

              <div>
                <label htmlFor="listing-category" className="field-label">
                  Listing Category <RequiredMark />
                </label>
                <select
                  id="listing-category"
                  name="category_id"
                  value={values.categoryId}
                  aria-invalid={Boolean(errors.categoryId)}
                  aria-describedby={errors.categoryId ? "error-category" : undefined}
                  disabled={categoriesLoading || Boolean(categoriesError)}
                  onChange={(event) => updateValue("categoryId", event.target.value)}
                  className="field-input"
                >
                  <option value="">
                    {categoriesLoading ? "Loading categories…" : "Select a category"}
                  </option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                {errors.categoryId ? <FieldError id="error-category">{errors.categoryId}</FieldError> : null}
                {categoriesError ? (
                  <div className="mt-1.5">
                    <FieldError>{categoriesError}</FieldError>
                    <button
                      type="button"
                      onClick={() => {
                        setCategoriesLoading(true);
                        setCategoriesError("");
                        fetchCategories()
                          .then((items) => setCategories(items.filter((item) => item.status !== false && item.status !== "inactive")))
                          .catch(() => setCategoriesError("We couldn’t load listing categories. Please try again."))
                          .finally(() => setCategoriesLoading(false));
                      }}
                      className="mt-1 text-xs font-semibold text-[#0EAAA4] underline"
                    >
                      Retry
                    </button>
                  </div>
                ) : null}
              </div>

              {subcategories.length ? (
                <div>
                  <label htmlFor="listing-subcategory" className="field-label">
                    Subcategory <span className="font-normal text-[#073B3A]/45">(Optional)</span>
                  </label>
                  <select
                    id="listing-subcategory"
                    name="subcategory_id"
                    value={values.subcategoryId}
                    aria-invalid={Boolean(errors.subcategoryId)}
                    aria-describedby={errors.subcategoryId ? "error-subcategory" : undefined}
                    onChange={(event) => updateValue("subcategoryId", event.target.value)}
                    className="field-input"
                  >
                    <option value="">Select a subcategory</option>
                    {subcategories.map((subcategory) => (
                      <option key={subcategory.id} value={subcategory.id}>
                        {subcategory.name}
                      </option>
                    ))}
                  </select>
                  {errors.subcategoryId ? <FieldError id="error-subcategory">{errors.subcategoryId}</FieldError> : null}
                </div>
              ) : null}

              <Field
                label="Contact Person Name"
                name="contact_person_name"
                value={values.contactPersonName}
                error={errors.contactPersonName}
                required
                maxLength={255}
                placeholder="Enter your full name"
                onChange={(value) => updateValue("contactPersonName", value)}
              />

              <Field
                label="Business Phone Number"
                name="phone"
                value={values.phone}
                error={errors.phone}
                required
                type="tel"
                inputMode="numeric"
                maxLength={10}
                prefix="+91"
                placeholder="98765 43210"
                onChange={(value) => {
                  const digits = value.replace(/\D/g, "");
                  const localNumber = digits.length === 12 && digits.startsWith("91")
                    ? digits.slice(2)
                    : digits;
                  updateValue("phone", localNumber.slice(0, 10));
                }}
                helpText="Use a number that customers can contact."
              />

              <Field
                label="Email Address"
                name="email"
                value={values.email}
                error={errors.email}
                type="email"
                maxLength={255}
                placeholder="Enter business email (optional)"
                onChange={(value) => updateValue("email", value)}
              />

              <div className="sm:col-span-2">
                <label htmlFor="listing-description" className="field-label">
                  Short Business Description <RequiredMark />
                </label>
                <textarea
                  id="listing-description"
                  name="description"
                  rows={4}
                  maxLength={500}
                  value={values.description}
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? "error-description description-count" : "description-count"}
                  onChange={(event) => updateValue("description", event.target.value)}
                  placeholder="Briefly describe your business or service"
                  className="field-input min-h-[108px] resize-y py-3"
                />
                <div className="mt-1 flex items-start justify-between gap-3">
                  {errors.description ? <FieldError id="error-description">{errors.description}</FieldError> : <span />}
                  <span id="description-count" className={`shrink-0 text-[11px] ${descriptionLength > 500 ? "text-red-600" : "text-[#073B3A]/45"}`}>
                    {descriptionLength}/500
                  </span>
                </div>
              </div>
            </div>

            {requestError ? (
              <p role="alert" className="mt-5 rounded-[9px] border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700">
                {requestError}
              </p>
            ) : null}

            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#e5efed] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href="/categories"
                className="inline-flex min-h-11 items-center justify-center rounded-[9px] border border-[#0EAAA4]/50 px-5 text-sm font-semibold text-[#0EAAA4] transition hover:bg-[#EAF9F7]"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSubmitting || categoriesLoading || Boolean(categoriesError)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] bg-[#0EAAA4] px-5 text-sm font-semibold text-white shadow-[0_6px_14px_rgba(14,170,164,0.18)] transition hover:bg-[#0b9892] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EAAA4]/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                    Saving Draft…
                  </>
                ) : (
                  <>
                    Continue to Full Listing
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>

          <aside className="hidden rounded-[16px] border border-[#dcecea] bg-gradient-to-b from-[#eaf9f7] to-white p-5 lg:block">
            <div className="flex size-12 items-center justify-center rounded-[12px] bg-white text-[#0EAAA4] shadow-sm">
              <Store className="size-6" strokeWidth={1.7} aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-base font-bold leading-snug text-[#073B3A]">
              List Your Business for Free
            </h2>
            <ul className="mt-4 space-y-3">
              {[
                "Get more visibility",
                "Reach local customers",
                "Build your online presence",
                "Easy and quick process",
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-xs leading-snug text-[#073B3A]/70">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#0EAAA4]" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </main>
  );
}

const fieldNames: Record<keyof FormValues, string> = {
  name: "name",
  categoryId: "category_id",
  subcategoryId: "subcategory_id",
  contactPersonName: "contact_person_name",
  phone: "phone",
  email: "email",
  description: "description",
};

const apiFieldToFormField: Record<string, keyof FormValues> = {
  name: "name",
  category_id: "categoryId",
  subcategory_id: "subcategoryId",
  contact_person_name: "contactPersonName",
  phone: "phone",
  email: "email",
  description: "description",
};

function ProgressIndicator() {
  return (
    <section aria-label="Listing progress" className="rounded-[12px] border border-[#dcecea] bg-white px-4 py-3.5 shadow-[0_4px_16px_rgba(7,59,58,0.04)] sm:px-5">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold sm:text-sm">
        <span className="text-[#0EAAA4]">Step 1 of 2</span>
        <span className="text-[#073B3A]/55">Basic Information</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[#e7efee]" aria-hidden="true">
        <div className="h-full w-1/2 rounded-full bg-[#0EAAA4]" />
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  error,
  required = false,
  type = "text",
  inputMode,
  maxLength,
  placeholder,
  prefix,
  helpText,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  error?: string;
  required?: boolean;
  type?: string;
  inputMode?: "numeric";
  maxLength?: number;
  placeholder: string;
  prefix?: string;
  helpText?: string;
  onChange: (value: string) => void;
}) {
  const inputId = `add-listing-${name}`;
  const errorId = `${inputId}-error`;
  return (
    <div>
      <label htmlFor={inputId} className="field-label">
        {label} {required ? <RequiredMark /> : <span className="font-normal text-[#073B3A]/45">(Optional)</span>}
      </label>
      <div className={`flex min-h-11 overflow-hidden rounded-[8px] border bg-white transition focus-within:ring-2 focus-within:ring-[#0EAAA4]/15 ${error ? "border-red-400 focus-within:border-red-500" : "border-[#dce6e4] focus-within:border-[#0EAAA4]"}`}>
        {prefix ? (
          <span className="inline-flex shrink-0 items-center border-r border-[#dce6e4] bg-[#f7faf9] px-3 text-sm font-medium text-[#073B3A]/65">
            {prefix}
          </span>
        ) : null}
        <input
          id={inputId}
          name={name}
          type={type}
          inputMode={inputMode}
          maxLength={maxLength}
          value={value}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-3 text-sm text-[#073B3A] outline-none placeholder:text-[#849693]"
        />
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : helpText ? <p className="mt-1 text-[11px] text-[#073B3A]/50">{helpText}</p> : null}
    </div>
  );
}

function RequiredMark() {
  return <span className="text-red-500" aria-hidden="true">*</span>;
}

function FieldError({ id, children }: { id?: string; children: string }) {
  return (
    <p id={id} className="mt-1 text-xs leading-snug text-red-600">
      {children}
    </p>
  );
}
