import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Verified Client",
    review:
      "I finally found a routine that works for me. Everything feels simple, practical and easy to keep up with.",
    initials: "SM",
  },
  {
    name: "James Carter",
    role: "Verified Client",
    review:
      "The guidance has been really helpful. I have more energy throughout the day and feel much better about my habits.",
    initials: "JC",
  },
  {
    name: "Emily Parker",
    role: "Verified Client",
    review:
      "What I liked most was the personal approach. Nothing felt forced, and the small changes made a real difference.",
    initials: "EP",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-slate-950 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-[0.18em] text-lime-400">
            Client Stories
          </span>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Real people. Real progress.
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-400 sm:text-base">
            See what people are saying about their experience with VitaFlow.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition duration-300 hover:-translate-y-1 hover:border-lime-400/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-3.5 w-3.5 fill-lime-400 text-lime-400"
                    />
                  ))}
                </div>

                <span className="text-xs text-slate-600">
                  5.0
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-300">
                “{testimonial.review}”
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-slate-800 pt-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-xs font-semibold text-lime-400">
                  {testimonial.initials}
                </div>

                <div>
                  <p className="text-sm font-medium text-white">
                    {testimonial.name}
                  </p>

                  <p className="mt-0.5 text-xs text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;