"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLearning } from "@/context/LearningContext";
import { CoinMascot } from "@/components/CoinMascot";

export default function RootRedirectPage() {
  const router = useRouter();
  const { profile, hydrated } = useLearning();

  useEffect(() => {
    if (!hydrated) return;
    if (!profile.onboarded) {
      router.replace("/onboarding");
    } else {
      router.replace("/home");
    }
  }, [hydrated, profile.onboarded, router]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
      <CoinMascot size={56} />
      <p className="font-serif text-lg text-forest">Đang mở thư viện JANE BÉ — English Quest...</p>
    </div>
  );
}
