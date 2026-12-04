"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useCallback,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Heart,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { saveDemoUserMobile } from "@/src/lib/demo-auth";

const DEMO_MOBILE = "123456789";
const DEMO_OTP = "4420";
const OTP_LENGTH = 4;
const RESEND_DELAY_SECONDS = 30;

type LoginDialogProps = {
  open: boolean;
  onClose: () => void;
  onAuthenticated: (mobile: string) => void;
};

export default function LoginDialog({
  open,
  onClose,
  onAuthenticated,
}: LoginDialogProps) {
  const titleId = useId();
  const mobileInput = useRef<HTMLInputElement>(null);
  const otpInputs = useRef<Array<HTMLInputElement | null>>([]);
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_DELAY_SECONDS);

  const close = useCallback(() => {
    setStep("mobile");
    setMobile("");
    setOtp(["", "", "", ""]);
    setError("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTarget = step === "mobile" ? mobileInput.current : otpInputs.current[0];
    focusTarget?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, open, step]);

  useEffect(() => {
    if (!open || step !== "otp" || secondsLeft === 0) return;

    const timer = window.setTimeout(
      () => setSecondsLeft((seconds) => Math.max(0, seconds - 1)),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [open, secondsLeft, step]);

  if (!open) return null;

  const submitMobile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedMobile = mobile.replace(/\D/g, "");
    if (normalizedMobile.length !== 10 && normalizedMobile !== DEMO_MOBILE) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (normalizedMobile !== DEMO_MOBILE) {
      setError(`For this demo, use mobile number ${DEMO_MOBILE}.`);
      return;
    }

    setMobile(normalizedMobile);
    setOtp(["", "", "", ""]);
    setError("");
    setSecondsLeft(RESEND_DELAY_SECONDS);
    setStep("otp");
  };

  const submitOtp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = otp.join("");
    if (code.length !== OTP_LENGTH) {
      setError("Enter the 4-digit verification code.");
      return;
    }
    if (code !== DEMO_OTP) {
      setError("That code is not correct. Please try again.");
      return;
    }

    saveDemoUserMobile(mobile);
    onAuthenticated(mobile);
  };

  const updateOtpDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...otp];
    nextOtp[index] = digit;
    setOtp(nextOtp);
    setError("");
    if (digit && index < OTP_LENGTH - 1) otpInputs.current[index + 1]?.focus();
  };

  const pasteOtp = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    setOtp(Array.from({ length: OTP_LENGTH }, (_, index) => pasted[index] ?? ""));
    setError("");
    otpInputs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  };

  const handleOtpKeyDown = (
    index: number,
    event: ReactKeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowLeft" && index > 0) otpInputs.current[index - 1]?.focus();
    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 sm:p-6">
      <button
        type="button"
        aria-label="Close login dialog"
        className="absolute inset-0 bg-[#071c2d]/65 backdrop-blur-[3px]"
        onClick={close}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 my-auto w-full max-w-[594px] overflow-hidden rounded-[16px] bg-white shadow-[0_28px_90px_rgba(0,22,36,0.32)]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 inline-flex size-8 items-center justify-center rounded-full text-[#73838e] transition-colors hover:bg-secondary/5 hover:text-secondary"
        >
          <X className="size-5" strokeWidth={1.8} aria-hidden="true" />
        </button>

        <div className="grid min-h-[330px] grid-cols-1 md:grid-cols-[1.36fr_1fr]">
          <div className="px-6 pb-6 pt-5 sm:px-8 sm:pb-7 sm:pt-6">
            <Brand />
            {step === "mobile" ? (
              <>
                <h1 id={titleId} className="mt-3 text-[23px] font-bold leading-tight text-[#112c3a]">
                  Welcome to iinfind
                </h1>
                <p className="mt-1.5 max-w-[300px] text-[13px] leading-[1.45] text-[#71828e]">
                  Login or create your account to explore, save and manage your favourite places and services.
                </p>

                <form className="mt-4" onSubmit={submitMobile}>
                  <label htmlFor="login-mobile" className="mb-1 block text-[12px] font-semibold text-[#193442]">
                    Mobile Number
                  </label>
                  <div className="flex h-[38px] overflow-hidden rounded-[8px] border border-[#dce4eb] bg-white focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
                    <span className="inline-flex shrink-0 items-center gap-1.5 border-r border-[#dce4eb] px-2.5 text-[12px] font-semibold text-[#193442]">
                      <span aria-hidden="true">🇮🇳</span>
                      +91
                      <span className="text-[10px] text-[#72818b]" aria-hidden="true">⌄</span>
                    </span>
                    <input
                      ref={mobileInput}
                      id="login-mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      value={mobile}
                      onChange={(event) => {
                        setMobile(event.target.value.replace(/\D/g, "").slice(0, 10));
                        setError("");
                      }}
                      placeholder="Enter 10-digit mobile number"
                      aria-describedby={error ? "login-error" : "login-demo-hint"}
                      className="min-w-0 flex-1 px-3 text-[12px] text-[#193442] outline-none placeholder:text-[#91a0aa]"
                    />
                  </div>
                  <p id="login-demo-hint" className="mt-1 text-[10px] text-[#8897a1]">
                    Demo number: {DEMO_MOBILE}
                  </p>
                  {error ? <p id="login-error" role="alert" className="mt-1 text-xs text-red-600">{error}</p> : null}
                  <PrimaryButton type="submit" className="mt-2.5">
                    Get OTP <ArrowRight className="size-[18px]" aria-hidden="true" />
                  </PrimaryButton>
                </form>

                <div className="my-2.5 flex items-center gap-3 text-[11px] text-[#71828e]">
                  <span className="h-px flex-1 bg-[#e3e9ed]" />
                  OR
                  <span className="h-px flex-1 bg-[#e3e9ed]" />
                </div>
                <p className="text-center text-[11px] leading-[1.4] text-[#71828e]">
                  By continuing, you agree to our
                  <br />
                  <a href="/terms" className="font-semibold text-primary hover:underline">Terms of Service</a>
                  {" "}and{" "}
                  <a href="/privacy" className="font-semibold text-primary hover:underline">Privacy Policy</a>.
                </p>
              </>
            ) : (
              <>
                <h1 id={titleId} className="mt-5 text-[22px] font-bold leading-tight text-[#112c3a]">
                  Verify Your Number
                </h1>
                <p className="mt-1 text-[12px] leading-[1.5] text-[#71828e]">
                  Enter the 4-digit verification code sent to
                  <br />
                  <span className="font-semibold text-[#193442]">+91 {mobile}</span>
                </p>

                <form className="mt-3.5" onSubmit={submitOtp}>
                  <div className="flex justify-center gap-2" aria-label="4-digit verification code">
                    {Array.from({ length: OTP_LENGTH }, (_, index) => (
                      <input
                        key={index}
                        ref={(element) => { otpInputs.current[index] = element; }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        aria-label={`Verification code digit ${index + 1}`}
                        maxLength={1}
                        value={otp[index] ?? ""}
                        onChange={(event) => updateOtpDigit(index, event.target.value)}
                        onKeyDown={(event) => handleOtpKeyDown(index, event)}
                        onPaste={pasteOtp}
                        className="h-[42px] w-[41px] rounded-[8px] border border-[#dce4eb] text-center text-[21px] font-semibold text-[#193442] outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    ))}
                  </div>

                  <div className="mt-2.5 flex min-h-5 items-center justify-center gap-1 text-[10px] text-[#83919b]">
                    <span>Didn’t receive the code?</span>
                    {secondsLeft > 0 ? (
                      <span>Resend OTP <span className="tabular-nums">({`00:${String(secondsLeft).padStart(2, "0")}`})</span></span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setOtp(["", "", "", ""]);
                          setError("");
                          setSecondsLeft(RESEND_DELAY_SECONDS);
                          otpInputs.current[0]?.focus();
                        }}
                        className="font-semibold text-primary hover:underline"
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>
                  {error ? <p id="otp-error" role="alert" className="mt-1 text-center text-xs text-red-600">{error}</p> : null}
                  <PrimaryButton type="submit" className="mt-2">
                    Verify OTP <ArrowRight className="size-[18px]" aria-hidden="true" />
                  </PrimaryButton>
                </form>

                <button
                  type="button"
                  onClick={() => {
                    setStep("mobile");
                    setOtp(["", "", "", ""]);
                    setError("");
                  }}
                  className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-primary-hover"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  Change Mobile Number
                </button>
              </>
            )}
          </div>

          <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#f0fbfb] to-[#e1f7f7] px-6 pb-5 pt-9 md:block">
            {step === "mobile" ? (
              <WelcomeAside />
            ) : (
              <OtpAside />
            )}
          </aside>
        </div>

        {step === "mobile" ? <FeatureFooter /> : null}
      </section>
    </div>
  );
}

function Brand() {
  return (
    <Image
      src="/assets/global/svg/infind-logo.svg"
      alt="iinfind"
      width={120}
      height={42}
      unoptimized
      className="h-[38px] w-auto"
    />
  );
}

function PrimaryButton({
  children,
  className = "",
  type = "button",
}: {
  children: ReactNode;
  className?: string;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      className={`inline-flex h-[40px] w-full items-center justify-center gap-2 rounded-[9px] bg-primary text-[13px] font-semibold text-white shadow-[0_5px_12px_rgba(11,172,161,0.16)] transition hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 ${className}`}
    >
      {children}
    </button>
  );
}

function WelcomeAside() {
  return (
    <>
      <h2 className="max-w-[165px] text-[21px] font-bold leading-[1.08] text-[#112c3a]">
        Discover
        <br />
        Local Services
        <br />
        <span className="text-primary">With Ease</span>
      </h2>
      <span className="mt-2.5 block h-0.5 w-8 rounded-full bg-primary" />
      <div className="mt-4 space-y-3.5">
        <Benefit icon={Search} title="Find What You Need">
          Explore trusted businesses, services and places near you.
        </Benefit>
        <Benefit icon={Heart} title="Save Your Favourites" tone="coral">
          Keep your favourite places and services in one place.
        </Benefit>
        <Benefit icon={Bookmark} title="Manage Your Listings" tone="blue">
          Add and manage your business listings easily.
        </Benefit>
      </div>
    </>
  );
}

function Benefit({
  icon: Icon,
  title,
  children,
  tone = "teal",
}: {
  icon: LucideIcon;
  title: string;
  children: string;
  tone?: "teal" | "coral" | "blue";
}) {
  const colors = {
    teal: "border-[#d2f4f2] bg-white text-primary",
    coral: "border-[#ffe1df] bg-[#fff0ef] text-[#ff514b]",
    blue: "border-[#d7edff] bg-[#e7f5ff] text-[#168de0]",
  };

  return (
    <div className="flex items-center gap-3">
      <span className={`inline-flex size-[44px] shrink-0 items-center justify-center rounded-full border-2 shadow-sm ${colors[tone]}`}>
        <Icon className="size-[21px]" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span>
        <span className="block text-[11px] font-semibold leading-tight text-[#193442]">{title}</span>
        <span className="mt-0.5 block text-[9px] leading-[1.35] text-[#71828e]">{children}</span>
      </span>
    </div>
  );
}

function OtpAside() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div className="relative mb-3 flex size-[126px] items-center justify-center rounded-full bg-[#daf5f3]">
        <Smartphone className="size-[75px] text-[#07585a]" strokeWidth={1.4} aria-hidden="true" />
        <span className="absolute left-[57px] top-[45px] rounded-[12px] bg-primary px-2 py-1 text-[12px] font-bold tracking-[3px] text-white shadow-md">
          ****
        </span>
        <span className="absolute -right-1 top-7 text-lg font-bold text-primary">〰</span>
        <span className="absolute -left-1 bottom-7 text-lg font-bold text-primary">〰</span>
      </div>
      <h2 className="text-[14px] font-bold text-[#193442]">Almost There!</h2>
      <p className="mt-1 max-w-[190px] text-[11px] leading-[1.45] text-[#71828e]">
        We&apos;ve sent a 4-digit code to your mobile number. Please enter it above to complete the login process.
      </p>
    </div>
  );
}

function FeatureFooter() {
  const features = [
    { icon: ShieldCheck, title: "Safe & Secure", caption: "Your information is protected" },
    { icon: Users, title: "Quick Login with OTP", caption: "No password needed" },
    { icon: Settings, title: "Manage Listings", caption: "Access and update anytime" },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 border-t border-[#dceff0] bg-[#f2fbfb] px-7 py-3.5 sm:grid-cols-3 sm:gap-0">
      {features.map((feature, index) => (
        <div
          key={feature.title}
          className={`flex items-center justify-center gap-2.5 ${index > 0 ? "sm:border-l sm:border-[#cfe3e5]" : ""}`}
        >
          <span className="text-primary">
            <feature.icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span>
            <span className="block text-[10px] font-semibold leading-tight text-[#193442]">{feature.title}</span>
            <span className="mt-0.5 block text-[8px] leading-tight text-[#71828e]">{feature.caption}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
