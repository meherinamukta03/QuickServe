"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, House, Menu, X } from "lucide-react";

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

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  function closeMenu() {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  }

  function handleMenuKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape") {
      closeMenu();
    }
  }

  const linkClass = (active: boolean) =>
    `nav-link${active ? " nav-link-active" : ""}`;

  return (
    <header className="site-header">
      <nav
        className="page-container navbar"
        aria-label="Main navigation"
        onKeyDown={handleMenuKeyDown}
      >
        <Link className="brand" href="/" onClick={closeMenu} aria-label="QuickServe home">
          <span className="brand-mark" aria-hidden="true">
            <House size={21} strokeWidth={2.4} />
          </span>
          <span className="brand-name">QuickServe</span>
        </Link>

        <div className="desktop-navigation">
          <Link className={linkClass(pathname === "/")} href="/">
            Home
          </Link>
          <div className="services-menu">
            <Link
              className={linkClass(pathname.startsWith("/services"))}
              href="/services"
              aria-haspopup="true"
            >
              Services <ChevronDown size={15} aria-hidden="true" />
            </Link>
            <div className="services-dropdown">
              {services.map((service) => (
                <Link key={service.slug} href={`/services?category=${service.slug}`}>
                  {service.label}
                </Link>
              ))}
            </div>
          </div>
          <Link
            className={linkClass(pathname === "/how-it-works")}
            href="/how-it-works"
          >
            How It Works
          </Link>
          <Link
            className={linkClass(pathname === "/become-a-provider")}
            href="/become-a-provider"
          >
            Become a Provider
          </Link>
          <Link
            className={linkClass(pathname === "/my-services")}
            href="/my-services"
          >
            My Services
          </Link>
        </div>

        <div className="desktop-actions">
          <Link className="login-link" href="/login">
            Login
          </Link>
          <Link className="primary-button" href="/get-started">
            Get Started
          </Link>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={(event) => {
            event.stopPropagation();
            setMobileMenuOpen((isOpen) => !isOpen);
          }}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {mobileMenuOpen && (
          <div className="mobile-navigation" id="mobile-navigation">
            <Link className={linkClass(pathname === "/")} href="/" onClick={closeMenu}>
              Home
            </Link>
            <div className="mobile-services-row">
              <Link
                className={linkClass(pathname.startsWith("/services"))}
                href="/services"
                onClick={closeMenu}
              >
                Services
              </Link>
              <button
                className="mobile-submenu-button"
                type="button"
                aria-label="Toggle service categories"
                aria-expanded={mobileServicesOpen}
                onClick={(event) => {
                  event.stopPropagation();
                  setMobileServicesOpen((isOpen) => !isOpen);
                }}
              >
                <ChevronDown size={18} aria-hidden="true" />
              </button>
            </div>
            {mobileServicesOpen && (
              <div className="mobile-service-list">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services?category=${service.slug}`}
                    onClick={closeMenu}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}
            <Link className={linkClass(pathname === "/how-it-works")} href="/how-it-works" onClick={closeMenu}>
              How It Works
            </Link>
            <Link
              className={linkClass(pathname === "/become-a-provider")}
              href="/become-a-provider"
              onClick={closeMenu}
            >
              Become a Provider
            </Link>
            <Link
              className={linkClass(pathname === "/my-services")}
              href="/my-services"
              onClick={closeMenu}
            >
              My Services
            </Link>
            <div className="mobile-actions">
              <Link className="login-link" href="/login" onClick={closeMenu}>
                Login
              </Link>
              <Link className="primary-button" href="/get-started" onClick={closeMenu}>
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
