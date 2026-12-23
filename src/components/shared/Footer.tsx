import Link from "next/link";
import { BriefcaseBusiness, Camera, House, Mail, MapPin, Phone, Users } from "lucide-react";

const services = [
  { label: "Cleaning", slug: "cleaning" },
  { label: "Plumbing", slug: "plumbing" },
  { label: "Electrical", slug: "electrical" },
  { label: "Painting", slug: "painting" },
  { label: "AC Repair", slug: "ac-repair" },
  { label: "Appliance Repair", slug: "appliance-repair" },
  { label: "Pest Control", slug: "pest-control" },
  { label: "Home Shifting", slug: "home-shifting" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
];

const providerLinks = [
  { label: "Become a Provider", href: "/become-a-provider" },
  { label: "Provider Guidelines", href: "/provider-guidelines" },
  { label: "How to Offer Services", href: "/how-to-offer-services" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "Help Center", href: "/help" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

function FooterLinkList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <section className="footer-column" aria-label={title}>
      <h2 className="footer-heading">{title}</h2>
      <ul className="footer-list">
        {links.map((link) => (
          <li key={link.href}>
            <Link className="footer-link" href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-grid">
          <section className="footer-brand-column" aria-label="About QuickServe">
            <Link className="footer-brand" href="/">
              <span className="footer-brand-mark" aria-hidden="true">
                <House size={20} strokeWidth={2.4} />
              </span>
              <span>QuickServe</span>
            </Link>
            <p className="footer-description">
              Your trusted platform for reliable home services. Find skilled professionals and make your home care easier.
            </p>
            <div className="social-placeholders" aria-label="Social media links coming soon">
              <span aria-label="Facebook coming soon" title="Facebook coming soon"><Users size={18} /></span>
              <span aria-label="Instagram coming soon" title="Instagram coming soon"><Camera size={18} /></span>
              <span aria-label="LinkedIn coming soon" title="LinkedIn coming soon"><BriefcaseBusiness size={18} /></span>
            </div>
          </section>

          <FooterLinkList title="Quick Links" links={quickLinks} />
          <FooterLinkList
            title="Our Services"
            links={services.map((service) => ({
              label: service.label,
              href: `/services?category=${service.slug}`,
            }))}
          />
          <FooterLinkList title="For Service Providers" links={providerLinks} />
          <FooterLinkList title="Customer Support" links={supportLinks} />

          <section className="footer-column" aria-label="Contact information">
            <h2 className="footer-heading">Contact Information</h2>
            <ul className="contact-list">
              <li><Mail size={16} aria-hidden="true" /><span>Email: your-email@example.com</span></li>
              <li><Phone size={16} aria-hidden="true" /><span>Phone: +880 1XXX-XXXXXX</span></li>
              <li><MapPin size={16} aria-hidden="true" /><span>Location: Your city, Bangladesh</span></li>
            </ul>
          </section>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} QuickServe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
