import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  ClipboardList,
  Target,
} from "lucide-react";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Share where you are",
    description:
      "A short intake covering your routine, sleep, energy and what you've already tried. Ten minutes, no wearable required.",
    points: ["Guided health questionnaire", "Optional device sync"],
  },
  {
    step: "02",
    icon: Target,
    title: "Get your plan",
    description:
      "Your coach builds a plan around your actual week — not an ideal one — with targets you can hit on the busy days too.",
    points: ["Nutrition and movement targets", "Reviewed by a real coach"],
  },
  {
    step: "03",
    icon: CalendarCheck,
    title: "Adjust as you go",
    description:
      "Check in every week, see what moved, and change what didn't work. The plan follows your progress, not the calendar.",
    points: ["Weekly progress review", "Unlimited plan adjustments"],
  },
];

const HowItWorks = () => {
  return (
    <section className="border-y border-slate-800 bg-slate-900 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1.5 text-xs font-medium text-lime-300">
            How it works
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Three steps to a plan that fits
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-400">
            No 12-week bootcamp, no all-or-nothing reset. Start where you are
            and build from there.
          </p>
        </div>

        {/* Steps */}
        <ol className="relative mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {/* Connector line (desktop only) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-20 hidden border-t border-dashed border-slate-700 lg:block"
          />

          {steps.map((item) => (
            <li
              key={item.step}
              className="relative rounded-3xl border border-slate-800 bg-slate-950 p-7 transition hover:border-lime-400/30 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-lime-400">
                  <item.icon className="h-5 w-5" />
                </span>

                <span className="text-4xl font-semibold text-slate-800">
                  {item.step}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {item.description}
              </p>

              <ul className="mt-6 space-y-2 border-t border-slate-800 pt-5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm text-slate-300"
                  >
                    <Check className="h-4 w-4 shrink-0 text-lime-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-800 bg-slate-950 p-8 text-center sm:p-10 lg:mt-16 lg:flex-row lg:text-left">
          <div>
            <h3 className="text-2xl font-semibold text-white sm:text-3xl">
              Ready to see where you stand?
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Book a free 20-minute consultation. No card, no commitment.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/consultation"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lime-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-lime-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
            >
              Book Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
            >
              See full process
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
