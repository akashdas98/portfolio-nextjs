import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";

import { CircuitUnderlay } from "@/components/CircuitUnderlay";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { PublicCircuitBackground } from "@/components/PublicCircuitBackground";
import { PublicCircuitPreload } from "@/components/PublicCircuitPreload";
import { PublicStartupSkeleton } from "@/components/PublicLoadingSkeleton";
import { getPublicProjects } from "@/lib/admin/data";
import { CONTACT_EMAIL } from "@/lib/site";
import portrait from "./home/akash-das.webp";
import { audiences, capabilities, packages, projectCopy } from "./home/content";
import styles from "./home/home.module.css";

const title = "Website Design, Custom Web Apps & CRM Integrations";
const description = "Website redesigns, custom web apps, SaaS MVP development, CRM and ecommerce integrations, and maintenance for small businesses, startups, and marketing teams.";
const heroEyebrow = "Website design & development";
const heroTitle = "Let your website make the case for your business";
const heroSummary = "When your site leaves people guessing, enquiries can stall. Give customers a clear next step and your team a way to follow through.";
const servicePrompts = Object.fromEntries(packages.map(({ serviceType, prompt }) => [serviceType, prompt]));

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Akash Das", locale: "en_IN", type: "website" },
  twitter: { card: "summary", title, description },
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const [{ service }, projects, requestHeaders] = await Promise.all([searchParams, getPublicProjects(), headers()]);
  const budgetCurrency = requestHeaders.get("x-vercel-ip-country") === "IN" ? "INR" : "USD";
  const selectedPackage = packages.find(
    (offer) => offer.id === service || ("previousIds" in offer && offer.previousIds.some((id) => id === service)),
  );
  const emailHref = selectedPackage
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(selectedPackage.title)}`
    : `mailto:${CONTACT_EMAIL}`;

  return (
    <>
      <PublicCircuitPreload source="/pcb-backgrounds/home-lens.svg" width={2400} height={11789} />
      <Header />

      <main id="top" className={`public-circuit-page ${styles.page}`} data-public-animations data-public-circuit>
        <PublicCircuitBackground
          imageUrl="/pcb-backgrounds/home.svg"
          lensImageUrl="/pcb-backgrounds/home-lens.svg"
          sourceWidth={2400}
          sourceHeight={11789}
        />
        <PublicStartupSkeleton eyebrow={heroEyebrow} title={heroTitle} summary={heroSummary} />
        <section className="hero shell circuit-exposed-section">
          <p className="eyebrow reveal"><CircuitUnderlay size="compact">{heroEyebrow}</CircuitUnderlay></p>
          <h1 className="reveal"><CircuitUnderlay size="heading">{heroTitle}</CircuitUnderlay></h1>
          <div className="hero-lower reveal">
            <p className="hero-copy">
              <CircuitUnderlay>{heroSummary}</CircuitUnderlay>
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Discuss Your Project</a>
              <a className="button button-secondary" href="#work">View Work</a>
            </div>
          </div>
          <div className="proof-strip reveal" aria-label="Professional overview">
            <span><CircuitUnderlay size="compact"><strong>6 years</strong> professional experience</CircuitUnderlay></span>
            <span><CircuitUnderlay size="compact"><strong>Full-stack</strong> product delivery</CircuitUnderlay></span>
            <span><CircuitUnderlay size="compact"><strong>Millions</strong> of production requests</CircuitUnderlay></span>
            <span><CircuitUnderlay size="compact"><strong>Kolkata</strong> India</CircuitUnderlay></span>
          </div>
        </section>

        <section id="services" className="case-section case-section-muted">
          <div className="shell">
            <div className="section-heading split-heading reveal">
              <div>
                <p className="eyebrow"><CircuitUnderlay size="compact">Services</CircuitUnderlay></p>
                <h2><CircuitUnderlay size="heading">Build a custom web app, launch a SaaS MVP, or integrate your CRM</CircuitUnderlay></h2>
              </div>
              <p><CircuitUnderlay>Start with what customers or staff need to do. Then choose what to build, connect, or fix.</CircuitUnderlay></p>
            </div>
            <div className="service-list">
              {packages.map((offer) => (
                <article className="service-row reveal" key={offer.id}>
                  <span className="service-number"><CircuitUnderlay size="compact">{offer.stage}</CircuitUnderlay></span>
                  <div>
                    <h3><CircuitUnderlay size="heading">{offer.title}</CircuitUnderlay></h3>
                    <p className="service-headline"><CircuitUnderlay>{offer.outcome}</CircuitUnderlay></p>
                  </div>
                  <div>
                    <p><CircuitUnderlay>{offer.description}</CircuitUnderlay></p>
                    <ul>{offer.deliverables.map((item) => <li key={item}><CircuitUnderlay size="compact">{item}</CircuitUnderlay></li>)}</ul>
                    <a className={`button button-primary ${styles.action}`} href={`?service=${offer.id}#contact`}>
                      {offer.action}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="who-its-for" className="case-section">
          <div className="shell">
            <div className="section-heading reveal">
              <p className="eyebrow"><CircuitUnderlay size="compact">Who it’s for</CircuitUnderlay></p>
              <h2><CircuitUnderlay size="heading">Where work gets stuck</CircuitUnderlay></h2>
            </div>
            <div className="capability-list reveal">
              {audiences.map(({ title, copy }) => (
                <div key={title}>
                  <h3><CircuitUnderlay size="heading">{title}</CircuitUnderlay></h3>
                  <p><CircuitUnderlay>{copy}</CircuitUnderlay></p>
                </div>
              ))}
            </div>
            <a className={`button button-primary reveal ${styles.action}`} href="#contact">
              Discuss Your Project
            </a>
          </div>
        </section>

        <section id="work" className="selected-work-section">
          <div className="shell">
            <div className="section-heading reveal">
              <p className="eyebrow"><CircuitUnderlay size="compact">Selected work</CircuitUnderlay></p>
              <h2><CircuitUnderlay size="heading">What changed for these teams</CircuitUnderlay></h2>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={{ ...project, ...projectCopy[project.slug] }} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="case-section">
          <div className={`shell reveal ${styles.aboutLayout}`}>
            <div>
              <div className="section-heading">
                <p className="eyebrow"><CircuitUnderlay size="compact">About</CircuitUnderlay></p>
                <h2><CircuitUnderlay size="heading">Hi, I’m Akash Das.</CircuitUnderlay></h2>
              </div>
              <div className={`about-copy ${styles.about}`}>
                <p><CircuitUnderlay>I’m a full-stack developer based in Kolkata, and I’ve spent the past six years building for the web. At The Sleep Company, I led the backend work that raised checkout delivery-date accuracy from 30% to 95%. I also built the system that helped the team capture 2.2 times as much lead activity each day.</CircuitUnderlay></p>
                <p><CircuitUnderlay>Now I’m taking on projects independently. I like working directly with founders and teams, getting to know their business and building websites and web apps they can put to work.</CircuitUnderlay></p>
                <a className={`button button-primary ${styles.action}`} href="#contact">Discuss Your Project</a>
              </div>
            </div>
            <div className={styles.portrait}>
              <Image src={portrait} alt="Portrait of Akash Das" sizes="(min-width: 440px) 392px, 90vw" />
            </div>
          </div>
        </section>

        <section className="case-section case-section-muted">
          <div className="shell">
            <div className="section-heading reveal">
              <p className="eyebrow"><CircuitUnderlay size="compact">Technical scope</CircuitUnderlay></p>
              <h2><CircuitUnderlay size="heading">The engineering behind the work</CircuitUnderlay></h2>
            </div>
            <div className="capability-list reveal">
              {capabilities.map(([name, copy]) => (
                <div key={name}>
                  <h3><CircuitUnderlay size="heading">{name}</CircuitUnderlay></h3>
                  <p><CircuitUnderlay>{copy}</CircuitUnderlay></p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="case-section">
          <div className="shell contact-grid">
            <div className="contact-intro reveal">
              <p className="eyebrow"><CircuitUnderlay size="compact">Project enquiry</CircuitUnderlay></p>
              <h2><CircuitUnderlay size="heading">{selectedPackage?.title ?? "What are you trying to make easier?"}</CircuitUnderlay></h2>
              <p><CircuitUnderlay>Tell me what customers or staff need to do and what’s getting in their way. I’ll follow up to discuss the first step, scope, and cost.</CircuitUnderlay></p>
              <div className="direct-links">
                <a href={emailHref}><CircuitUnderlay size="compact">{CONTACT_EMAIL}</CircuitUnderlay></a>
                <a href="https://linkedin.com/in/akash291298" target="_blank" rel="noreferrer"><CircuitUnderlay size="compact">LinkedIn ↗</CircuitUnderlay></a>
              </div>
            </div>
            <div className="reveal">
              <ContactForm
                key={selectedPackage?.id ?? "general-enquiry"}
                messageLabel="What would you like help with?"
                enquiry={{
                  defaultServiceType: selectedPackage?.serviceType ?? "Build",
                  servicePrompts,
                  budgetCurrency,
                }}
                submitLabel="Send Enquiry"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className={`site-footer ${styles.footer}`}>
        <div className="shell footer-inner">
          <p>Akash Das · Web Developer</p>
          <p>Kolkata, India</p>
        </div>
      </footer>
    </>
  );
}
