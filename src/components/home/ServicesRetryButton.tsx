"use client";

import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

export default function ServicesRetryButton() {
  const router = useRouter();

  return (
    <button
      className="services-retry-button"
      type="button"
      onClick={() => router.refresh()}
    >
      <RefreshCw size={16} aria-hidden="true" />
      Try Again
    </button>
  );
}
