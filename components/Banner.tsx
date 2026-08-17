import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const services = [
  {
    href: "/services/nutrition",
    image: "/images/p4.jpg",
    step: "01",
    title: "Nutrition Planning",
    description: "Personalized plans built around your goals.",
  },
  {
    href: "/services/fitness",
    image: "/images/p3.jpg",
    step: "02",
    title: "Fitness Coaching",
    description: "Move better, feel stronger and stay consistent.",
  },
  {
    href: "/services/wellness",
    image: "/images/p2.jpg",
    step: "03",
    title: "Wellness Coaching",
    description: "Build healthier habits that last.",
  },
  {
    href: "/services/consultation",
    image: "/images/p1.jpg",
    step: "04",
    title: "Personal Consultation",
    description: "One-on-one guidance tailored to you.",
  },
];

const stats = [
  { value: "12k+", label: "Members guided" },
  { value: "94%", label: "Stick to their plan" },
  { value: "4.9/5", label: "Average rating" },
];

const Banner = () => {
  return (
    <section className="relative isolate overflow-hidden ">
      {/* Background */}
      <Image
        src="/images/banner1.jpg"
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        fetchPriority="high"
        className="-z-10 object-cover object-center"
      />

      <div className="absolute inset-0 -z-10 " />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-slate-950 via-slate-950/70 to-slate-950/30" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">

        {/* Left Content */}
        <div className="max-w-xl">
          <span className="inline-flex items-center rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1.5 text-xs font-medium text-lime-300 sm:text-sm">
            Better habits. A healthier you.
          </span>

          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Your Health.
            <br />
            Your Data.
            <br />
            <span className="text-lime-400">Your Future.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            VitaFlow helps you understand your daily habits, energy, sleep and
            fitness — all in one place.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/consultation"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lime-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-lime-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
            >
              Book Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40"
            >
              Learn More
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Stats */}
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-semibold text-white sm:text-3xl">
                  {stat.value}
                </dd>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Side - Services */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group relative aspect-4/3 overflow-hidden rounded-2xl border border-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400 sm:aspect-square lg:aspect-4/3"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-xs font-medium uppercase tracking-wider text-lime-400">
                  {service.step}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-white sm:text-base lg:text-lg">
                  {service.title}
                </h3>
                <p className="mt-1 hidden text-xs leading-5 text-slate-300 sm:block">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;
