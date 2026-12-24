import { BadgeCheck, CheckCircle2, Users } from "lucide-react";
import { fetchServiceCategories } from "@/lib/api/services";
import ProviderApplicationForm from "@/components/providers/ProviderApplicationForm";

export const dynamic = "force-dynamic";

const highlights = [
  "Reach customers looking for trusted local professionals.",
  "Showcase your skills across the categories you know best.",
  "Manage your work with a simple, flexible application process.",
];

export default async function BecomeAProviderPage() {
  let categories: string[] = [];
  let categoryError: string | null = null;

  try {
    const result = await fetchServiceCategories();
    categories = result.data;
  } catch (error) {
    categoryError =
      error instanceof Error
        ? error.message
        : "Unable to load service categories right now.";
  }

  return (
    <main aria-label="Become a provider page">
      <section className="provider-section">
        <div className="page-container provider-layout">
          <div className="provider-intro">
            <span className="hero-badge">
              <BadgeCheck size={16} aria-hidden="true" />
              Join QuickServe
            </span>
            <h1 className="provider-title">
              Turn Your Skills Into a{" "}
              <span className="hero-title-accent">Growing Service Business</span>
            </h1>
            <p className="provider-description">
              Apply to offer your services on QuickServe. Share a few details about
              your experience and area of work, and our team will review your
              application.
            </p>
            <ul className="provider-highlights">
              {highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="provider-note">
              <Users size={18} aria-hidden="true" />
              <span>Already browsing services? Explore what customers need.</span>
            </div>
          </div>

          <ProviderApplicationForm
            categories={categories}
            categoryError={categoryError}
          />
        </div>
      </section>
    </main>
  );
}
