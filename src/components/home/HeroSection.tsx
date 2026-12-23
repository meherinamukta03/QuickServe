import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { HERO_IMAGE } from "@/config/hero";

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="page-container hero-grid">
        <div className="hero-content">
          <span className="hero-badge">
            <BadgeCheck size={16} aria-hidden="true" />
            Your Trusted Service Marketplace
          </span>

          <h1 id="hero-heading" className="hero-title">
            Find the <span className="hero-title-accent">Right Service</span>,
            Right When You Need It.
          </h1>

          <p className="hero-description">
            Discover trusted professionals for your everyday needs. From home
            repairs to personal services, QuickServe makes finding the right
            help simple and convenient.
          </p>

          <div className="hero-actions">
            <Link className="hero-primary-button" href="/services">
              Explore Services
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="hero-secondary-button" href="/become-a-provider">
              Become a Provider
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <Image
              src={HERO_IMAGE.url}
              alt={HERO_IMAGE.alt}
              width={HERO_IMAGE.width}
              height={HERO_IMAGE.height}
              className="hero-image"
              sizes="(max-width: 820px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
