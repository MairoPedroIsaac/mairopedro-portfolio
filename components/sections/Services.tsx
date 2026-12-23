import Image from "next/image";
import Reveal from "@/components/motion/Reveal";

// Real photos, free for commercial use without credit.
// From Pexels. Websites: Tranmautritam. Web apps: Jakub Zerdzicki. Mobile apps: Czapp Árpád.
// `focus` keeps the screen in the picture when it is cropped.
const services = [
  {
    photo: "/images/services/websites.webp",
    alt: "A website open on a laptop, with its design on a large monitor behind it",
    focus: "12% 50%",
    title: "Websites",
    description:
      "Fast, polished business websites that make a strong first impression and turn visitors into enquiries and paying customers.",
    deliverables: [
      "Business websites",
      "Landing pages",
      "SEO & speed",
    ],
  },
  {
    photo: "/images/services/web-apps.webp",
    alt: "A colourful task board app on a tablet, with live charts and data on the screen behind it",
    focus: "72% 50%",
    title: "Web Apps",
    description:
      "Custom tools built around how your business works: dashboards, booking, invoicing, client portals and secure logins.",
    deliverables: [
      "Dashboards",
      "Payments",
      "Client portals",
    ],
  },
  {
    photo: "/images/services/mobile-apps.webp",
    alt: "A hand holding a phone with a bright screen full of apps",
    focus: "56% 50%",
    title: "Mobile Apps",
    description:
      "Smooth, reliable apps for iPhone and Android that keep your customers close and coming back.",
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
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-panel">
                <div className="relative aspect-[4/3] md:aspect-square overflow-hidden">
                  <Image
                    src={service.photo}
                    alt={service.alt}
                    fill
                    preload={index === 0}
                    quality={90}
                    // The photo is wider than the card shows, so ask for the full width to keep it sharp.
                    sizes="(min-width: 1280px) 560px, (min-width: 768px) 50vw, 115vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                    style={{ objectPosition: service.focus }}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 lg:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-2xl font-bold text-white">{service.title}</h2>
                    <span className="text-sm font-semibold text-grey-2 tabular-nums">0{index + 1}</span>
                  </div>
                  <p className="mt-3 flex-1 text-neutral-400 leading-relaxed">{service.description}</p>
                  <ul className="mt-6 border-t border-white/10 pt-5 space-y-2 text-sm text-grey-1">
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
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
