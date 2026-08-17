"use client";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section className="bg-slate-950 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60">
          <div className="grid lg:grid-cols-2">

            {/* Image Side */}
            <div className="relative min-h-[420px] lg:min-h-[620px]">
              <img
                src="/images/p2.jpg"
                alt="Wellness consultation"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

              <div className="absolute bottom-0 left-0 max-w-lg p-6 sm:p-8 lg:p-10">
                <span className="text-sm font-medium uppercase tracking-[0.18em] text-lime-400">
                  Let’s talk
                </span>

                <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  Ready to make a change?
                </h2>

                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Tell us a little about yourself and what you want to
                  achieve. We’ll help you find the right place to start.
                </p>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="max-w-xl">
                <span className="text-sm font-medium uppercase tracking-[0.18em] text-lime-400">
                  Contact us
                </span>

                <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                  Start your wellness journey
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Have a question or want to book a consultation? Send us a
                  message and our team will get back to you.
                </p>

                <form className="mt-8 space-y-5">

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-slate-300"
                      >
                        Your name
                      </label>

                      <input
                        id="name"
                        type="text"
                        placeholder="John Smith"
                        className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-lime-400/60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-slate-300"
                      >
                        Email address
                      </label>

                      <input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-lime-400/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      What can we help with?
                    </label>

                    <select
                      id="service"
                      defaultValue=""
                      className="w-full appearance-none rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-400 outline-none transition focus:border-lime-400/60"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      <option value="nutrition">Nutrition Planning</option>
                      <option value="fitness">Fitness Coaching</option>
                      <option value="wellness">Wellness Coaching</option>
                      <option value="consultation">
                        Personal Consultation
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Message
                    </label>

                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us a little about what you're looking for..."
                      className="w-full resize-none rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-lime-400/60"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-lime-300"
                  >
                    Send Message
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </form>

                {/* Contact Details */}
                <div className="mt-8 grid gap-4 border-t border-slate-800 pt-6 sm:grid-cols-3">

                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-lime-400" />
                    <div>
                      <p className="text-xs text-slate-500">Email</p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        hello@vitaflow.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-lime-400" />
                    <div>
                      <p className="text-xs text-slate-500">Phone</p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        +1 800 555 0199
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 shrink-0 text-lime-400" />
                    <div>
                      <p className="text-xs text-slate-500">Location</p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        New York, USA
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;