import { Suspense } from "react";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import ServicesSkeleton from "@/components/home/ServicesSkeleton";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main aria-label="QuickServe home page">
      <HeroSection />
      <Suspense fallback={<ServicesSkeleton />}>
        <ServicesSection />
      </Suspense>
    </main>
  );
}
