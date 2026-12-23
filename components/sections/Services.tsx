import Image from "next/image";
import Link from "next/link";
import ProjectReel from "@/components/ProjectReel";
import Reveal from "@/components/motion/Reveal";
import { projects } from "@/lib/data";

// Each service is shown with a real project. `image` replaces the project's clip.
const services = [
  {
    title: "Websites",
    description: "A fast, clean website that shows people what you do and makes it easy for them to contact you.",
    includes: ["Business websites", "Landing pages", "SEO and speed"],
    example: "powerhand-design",
  },
  {
    title: "Web apps",
    description:
      "Tools built around how your business works: dashboards, bookings, invoices, client portals and secure logins.",
    includes: ["Dashboards", "Payments", "Client portals"],
    example: "hibare-stays",
  },
  {
    title: "Mobile apps",
    description:
      "Apps for iPhone and Android. Your app and your website can share one account, the way SwiftBill does.",
    includes: ["iOS and Android", "Booking and ordering", "App store launch"],
    example: "swiftbill",
    image: "/images/projects/swiftbill-android-app.webp",
  },
];

const steps = [
  { title: "The first call is free", text: "Tell me what you need and ask me anything." },
  { title: "A clear plan", text: "You know what you're getting, and when, before I start." },
  { title: "Regular updates", text: "You see the progress until your project is live." },
];

export default function Services() {
  return (
    <section id="services" className="bg-black px-6 md:px-12 lg:px-24 pb-20 md:pb-28">
      <div className="container-page">
        <div className="space-y-24 md:space-y-36">
          {services.map((s, i) => {
            const project = projects.find((p) => p.slug === s.example)!;
            const number = String(i + 1).padStart(2, "0");
            return (
              <article key={s.title} className="grid md:grid-cols-12 gap-6 md:gap-12 items-end">
                <div className={`md:col-span-8 ${i % 2 ? "md:order-2" : ""}`}>
                  {/* On phones the number sits above the picture, the same as on the home page. */}
                  <div className="md:hidden mb-5 font-display text-5xl font-extrabold text-grey-1 leading-none tabular-nums">
                    {number}
                  </div>
                  {s.image ? (
                    <Link
                      href={project.link}
                      aria-label={`${project.title} case study`}
                      className="group relative block aspect-[16/9] overflow-hidden rounded-[6px] border border-white/10"
                    >
                      <Image
                        src={s.image}
                        alt={`${project.title} on a phone`}
                        fill
                        sizes="(min-width: 768px) 720px, 100vw"
                        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                  ) : (
                    <ProjectReel
                      video={project.video}
                      poster={project.poster}
                      title={project.title}
                      href={project.link}
                      phoneVideo={project.phoneVideo}
                      phonePoster={project.phonePoster}
                    />
                  )}
                </div>

                <Reveal className={`md:col-span-4 ${i % 2 ? "md:order-1" : ""}`}>
                  <div className="hidden md:block border-b border-white/15 pb-4 mb-5 font-display text-6xl font-extrabold text-grey-1 leading-none tabular-nums">
                    {number}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">{s.title}</h2>
                  <p className="mt-4 text-neutral-400 leading-relaxed">{s.description}</p>
                  <p className="mt-5 text-sm text-neutral-500">{s.includes.join("  /  ")}</p>
                  <Link href={project.link} className="draw-link inline-block mt-7 pb-0.5 text-sm font-semibold text-white">
                    See {project.title} →
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>

        {/* What working together looks like */}
        <div className="mt-24 md:mt-36 grid sm:grid-cols-3 border-t border-white/15">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className="pt-6 pb-2 sm:pr-8">
              <h3 className="text-white font-semibold tracking-normal">{s.title}</h3>
              <p className="text-neutral-500 text-sm mt-1.5 leading-relaxed">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
