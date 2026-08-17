import Link from "next/link";
import {
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-14">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-400">
                <span className="font-bold text-slate-950">
                  V
                </span>
              </div>

              <span className="text-xl font-bold text-white">
                Vita<span className="text-lime-400">Flow</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              Personalized wellness guidance designed to help you build
              better habits, feel healthier and make lasting changes to
              your everyday life.
            </p>

            {/* Contact Details */}
            <div className="mt-6 space-y-3">
              <a
                href="mailto:hello@vitaflow.com"
                className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-lime-400" />
                hello@vitaflow.com
              </a>

              <a
                href="tel:+18005550199"
                className="flex items-center gap-3 text-sm text-slate-400 transition hover:text-white"
              >
                <Phone className="h-4 w-4 text-lime-400" />
                +1 (800) 555-0199
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2">
              <Link
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-lime-400/40 hover:bg-lime-400/10 hover:text-lime-400"
              >
                <FaFacebook className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-lime-400/40 hover:bg-lime-400/10 hover:text-lime-400"
              >
                <FaInstagram className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-lime-400/40 hover:bg-lime-400/10 hover:text-lime-400"
              >
                <FaTwitter className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition hover:border-lime-400/40 hover:bg-lime-400/10 hover:text-lime-400"
              >
                <FaLinkedin className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/about"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/services"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  href="/how-it-works"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  How It Works
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">
              Services
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/services/nutrition"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Nutrition Planning
                </Link>
              </li>

              <li>
                <Link
                  href="/services/fitness"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Fitness Coaching
                </Link>
              </li>

              <li>
                <Link
                  href="/services/wellness"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Wellness Coaching
                </Link>
              </li>

              <li>
                <Link
                  href="/consultation"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  Personal Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-lime-400" />

              <h3 className="text-sm font-semibold text-white">
                Opening Hours
              </h3>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">
                  Mon – Fri
                </span>

                <span className="text-slate-300">
                  9:00 – 18:00
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-500">
                  Saturday
                </span>

                <span className="text-slate-300">
                  10:00 – 15:00
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-500">
                  Sunday
                </span>

                <span className="text-slate-500">
                  Closed
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />

              <p className="text-xs leading-5 text-slate-500">
                120 Wellness Avenue,
                <br />
                New York, NY
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">
              Find Us
            </h3>

            <div className="relative mt-5 h-32 overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
              <iframe
                title="VitaFlow location"
                src="https://www.google.com/maps?q=New+York,USA&output=embed"
                className="h-full w-full opacity-60 grayscale"
                loading="lazy"
              />

              <div className="pointer-events-none absolute inset-0 bg-lime-400/5" />
            </div>

            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-lime-400 transition hover:text-lime-300"
            >
              Get directions
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-3 border-t border-slate-800 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} VitaFlow. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link
              href="/privacy"
              className="transition hover:text-slate-300"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-slate-300"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/cookies"
              className="transition hover:text-slate-300"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;