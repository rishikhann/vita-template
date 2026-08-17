import Link from "next/link";
import { PhoneCall, Mail, ShieldAlert } from "lucide-react";

export function Topbar() {
  return (
    <div className="w-full border-b border-slate-800 bg-slate-950 text-xs text-slate-300">
      <div className="mx-auto flex min-h-10 w-full max-w-7xl items-center justify-between gap-4 py-2 px-4 sm:px-6 lg:px-8">
        
        {/* Left Side */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          {/* Phone */}
          <a
            href="tel:+18005550199"
            className="flex shrink-0 items-center gap-1.5 transition-colors hover:text-white"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0 text-lime-400" />

            <span className="hidden font-medium sm:inline">
              Emergency:
            </span>

            <span className="font-medium text-white">
              +1 (800) 555-0199
            </span>
          </a>

          {/* Email */}
          <a
            href="mailto:support@pulsecare.com"
            className="hidden min-w-0 items-center gap-1.5 transition-colors hover:text-white md:flex"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-lime-400" />
            <span className="truncate">support@pulsecare.com</span>
          </a>
        </div>

        {/* Right Side */}
        <Link
          href="/urgent-care"
          className="flex shrink-0 items-center gap-1.5 font-semibold text-red-400 transition-colors hover:text-red-300"
        >
          <ShieldAlert className="h-3.5 w-3.5" />
          <span>Urgent Care</span>
        </Link>
      </div>
    </div>
  );
}

export default Topbar;