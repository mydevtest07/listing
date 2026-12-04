"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import LoginDialog from "@/src/components/auth/LoginDialog";

export default function LoginPage() {
  const router = useRouter();
  const returnHome = () => router.replace("/");
  const returnTo = () => {
    const requestedPath = new URLSearchParams(window.location.search).get("next");
    const safePath =
      requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
        ? requestedPath
        : "/";
    router.replace(safePath);
  };

  return (
    <div className="relative flex min-h-[calc(100vh-145px)] items-center justify-center overflow-hidden bg-[#e9f5f7]">
      <Image
        src="/assets/home/hero-chandigarh.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#0c3b46]/40" />
      <div className="relative z-10 px-6 text-center text-white">
        <h1 className="text-3xl font-bold sm:text-5xl">Find Places. Find Services.</h1>
        <p className="mt-3 text-base text-white/85 sm:text-lg">
          Discover trusted local businesses and services near you.
        </p>
      </div>
      <LoginDialog
        open
        onClose={returnHome}
        onAuthenticated={returnTo}
      />
    </div>
  );
}
