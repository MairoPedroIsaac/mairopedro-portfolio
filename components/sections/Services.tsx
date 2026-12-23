import styles from "./Services.module.css";
import Reveal from "@/components/motion/Reveal";
import { MobileAppsArt, WebAppsArt, WebsitesArt } from "./ServiceArt";

const services = [
  {
    Art: WebsitesArt,
    title: "Websites",
    accent: styles.pink,
    hook: "Your shop never closes.",
    description:
      "It's midnight and someone is looking for exactly what you do. You're asleep. Your website isn't.",
    deliverables: [
      "Business websites",
      "Landing pages",
      "SEO & speed",
    ],
  },
  {
    Art: WebAppsArt,
    title: "Web Apps",
    accent: styles.amber,
    hook: "Put the paperwork down.",
    description:
      "Who booked, who paid, who still owes you. Your app keeps track of it all, so you can do the work you love.",
    deliverables: [
      "Dashboards",
      "Payments",
      "Client portals",
    ],
  },
  {
    Art: MobileAppsArt,
    title: "Mobile Apps",
    accent: styles.teal,
    hook: "One tap and they're back.",
    description:
      "Your app sits right next to the ones your customers open every day. They book, they order, they come back.",
    deliverables: [
      "iOS & Android",
      "Booking & ordering",
      "App store launch",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-black px-6 md:px-12 lg:px-24 pb-20 md:pb-28">
      <div className="container-page">

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 120} className="h-full">
              <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-panel ${service.accent} ${styles.card}`}>
                <div className="relative aspect-[4/3] md:aspect-square overflow-hidden">
                  <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]">
                    <service.Art />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-2xl font-bold text-white">{service.title}</h2>
                    <span className="text-sm font-semibold text-grey-2 tabular-nums">0{index + 1}</span>
                  </div>
                  <p className={`${styles.hook} mt-4 text-xl font-bold leading-snug`}>{service.hook}</p>
                  <p className="mt-2 flex-1 text-neutral-300 leading-relaxed">{service.description}</p>
                  <ul className={`${styles.list} mt-6 border-t pt-5 space-y-2 text-sm text-grey-1`}>
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" aria-hidden="true">
                          <path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-6 p-6 lg:p-8 lg:py-10 bg-panel rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              From idea to launch. <span className="text-grey-2">Let&apos;s talk.</span>
            </h2>
            <p className="text-neutral-400 max-w-xl">
              Free first call, a clear plan and regular updates until your project is live.
            </p>
          </div>
          <a
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-grey-1 transition-colors duration-300 no-underline whitespace-nowrap"
          >
            Work With Me <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
