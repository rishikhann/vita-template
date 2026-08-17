import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowRight, Moon, TrendingUp, Utensils } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "One dashboard for everything",
    description:
      "Steps, workouts, sleep and meals land in a single view — no more jumping between five different apps.",
  },
  {
    icon: Moon,
    title: "Recovery you can actually see",
    description:
      "We turn your sleep and rest days into a readable score, so you know when to push and when to ease off.",
  },
  {
    icon: Utensils,
    title: "Nutrition without the guesswork",
    description:
      "Meal guidance built around your routine and preferences, adjusted as your goals change.",
  },
  {
    icon: TrendingUp,
    title: "Progress that compounds",
    description:
      "Small weekly targets, reviewed with a coach, so the habits stay long after the motivation fades.",
  },
];

const WhyVitaFlow = () => {
  return (
    <section className="bg-slate-950 py-16 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">

        {/* Image */}
        <div className="relative">
          <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-white/10 lg:aspect-square">
            <Image
              src="/images/banner2.jpg"
              alt="A VitaFlow coach reviewing a member's weekly plan"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 to-transparent" />
          </div>

          {/* Floating stat card */}
          <div className="absolute -bottom-6 left-4 w-56 rounded-2xl border border-white/10 bg-slate-900/90 p-5 shadow-xl backdrop-blur sm:left-6 lg:-right-6 lg:left-auto">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Avg. energy score
            </p>
            <p className="mt-2 flex items-baseline gap-2 text-3xl font-semibold text-white">
              82
              <span className="flex items-center gap-1 text-sm font-medium text-lime-400">
                <TrendingUp className="h-4 w-4" />
                18%
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-400">
              After 8 weeks with a coach
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="mt-10 lg:mt-0">
          <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1.5 text-xs font-medium text-lime-300">
            Why VitaFlow
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Health advice is everywhere.
            <span className="block text-lime-400">Clarity isn&apos;t.</span>
          </h2>

          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
            VitaFlow connects the dots between what you do and how you feel —
            then pairs the numbers with a real coach who helps you act on them.
          </p>

          <ul className="mt-10 space-y-6">
            {features.map((feature) => (
              <li key={feature.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/10 text-lime-400">
                  <feature.icon className="h-5 w-5" />
                </span>

                <div>
                  <h3 className="text-base font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
          >
            More about our approach
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyVitaFlow;
