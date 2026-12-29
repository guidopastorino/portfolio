import {
  ArrowUpRightIcon,
  DownloadIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { AiChatShell } from "@/components/ai-chat/ai-chat-shell";
import { ContextFlow } from "@/components/home/context-flow";
import { SectionHeading } from "@/components/home/section-heading";
import { StackList } from "@/components/home/stack-list";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { TrackedAnchor } from "@/components/tracked-anchor";
import { buttonVariants } from "@/components/ui/button";
import { experience, projects, siteConfig, skillGroups } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

const [featuredProject, ...otherProjects] = projects;

const largeButton = "h-10 px-4 text-sm";

function ExternalLink({
  href,
  linkId,
  location,
  className,
  children,
}: {
  href: string;
  linkId: string;
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <TrackedAnchor
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      event="external_link_click"
      eventParams={{ link_id: linkId, location }}
      className={cn(
        "inline-flex items-center gap-1.5 underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
    </TrackedAnchor>
  );
}

function Highlights({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-2.5 h-px w-3 shrink-0 bg-foreground/40"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Hero() {
  return (
    <section id="about" className="relative scroll-mt-14">
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 @4xl:grid-cols-[1.25fr_1fr] @4xl:gap-16 @4xl:py-28">
        <div>
          <h1 className="text-5xl font-semibold tracking-tighter text-balance @2xl:text-7xl">
            {siteConfig.name}
          </h1>
          <p className="mt-4 text-lg text-balance text-foreground/80 @2xl:text-xl">
            {siteConfig.title}, {siteConfig.focus}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground">
            {siteConfig.bio}
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href="#projects" className={cn(buttonVariants(), largeButton)}>
              View projects
            </a>
            <TrackedAnchor
              href={siteConfig.resumeUrl}
              download
              event="resume_download"
              eventParams={{ location: "about" }}
              className={cn(
                buttonVariants({ variant: "outline" }),
                largeButton,
              )}
            >
              <DownloadIcon data-icon="inline-start" />
              Resume
            </TrackedAnchor>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon aria-hidden="true" className="size-4" />
              {siteConfig.location}
            </span>
            <ExternalLink
              href={siteConfig.github}
              linkId="github"
              location="about"
              className="hover:text-foreground"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </ExternalLink>
            <ExternalLink
              href={siteConfig.linkedin}
              linkId="linkedin"
              location="about"
              className="hover:text-foreground"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </ExternalLink>
          </div>
        </div>
        <ContextFlow />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 space-y-8">
      <SectionHeading>Experience</SectionHeading>
      <div className="grid gap-x-16 gap-y-4 @3xl:grid-cols-[1fr_1.25fr]">
        <div>
          <h3 className="text-lg font-semibold">
            {experience.role} at{" "}
            <ExternalLink
              href={experience.href}
              linkId={experience.company}
              location="experience"
              className="underline decoration-foreground/30 hover:decoration-foreground"
            >
              {experience.company}
            </ExternalLink>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {experience.period}
            <br />
            {experience.location}, {experience.type.toLowerCase()}
          </p>
        </div>
        <p className="text-base leading-relaxed text-pretty text-muted-foreground">
          {experience.summary}
        </p>
      </div>
      <div className="grid gap-px border bg-border @3xl:grid-cols-2">
        {experience.products.map((product) => (
          <article
            key={product.name}
            className="flex flex-col gap-6 bg-card p-5 sm:p-7"
          >
            <div>
              <h4 className="text-xl font-semibold tracking-tight">
                {product.href ? (
                  <ExternalLink
                    href={product.href}
                    linkId={product.name}
                    location="experience"
                  >
                    {product.name}
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                  </ExternalLink>
                ) : (
                  product.name
                )}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-pretty">
                {product.tagline}
              </p>
            </div>
            <Highlights items={product.highlights} />
            <div className="mt-auto">
              <StackList items={product.stack} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

type Project = (typeof projects)[number];

function ProjectLinks({ project }: { project: Project }) {
  if (!project.liveUrl && !project.repoUrl) return null;

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
      {project.liveUrl ? (
        <ExternalLink
          href={project.liveUrl}
          linkId={project.title}
          location="projects"
        >
          Visit site
          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </ExternalLink>
      ) : null}
      {project.repoUrl ? (
        <ExternalLink
          href={project.repoUrl}
          linkId={`${project.title} repo`}
          location="projects"
        >
          <GitHubIcon className="size-4" />
          View code
        </ExternalLink>
      ) : null}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <SectionHeading
        action={
          <ExternalLink
            href={siteConfig.github}
            linkId="github"
            location="projects"
            className="shrink-0 text-sm text-muted-foreground hover:text-foreground"
          >
            More on GitHub
            <ArrowUpRightIcon aria-hidden="true" className="size-4" />
          </ExternalLink>
        }
      >
        Projects
      </SectionHeading>

      <article className="border bg-card">
        {featuredProject.image ? (
          <Image
            {...featuredProject.image}
            alt={featuredProject.image.alt}
            sizes="(min-width: 1152px) 1104px, 100vw"
            className="h-auto w-full border-b"
          />
        ) : null}
        <div className="grid gap-x-16 gap-y-6 p-5 sm:p-7 @3xl:grid-cols-[1fr_1.25fr]">
          <div className="space-y-5">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight">
                {featuredProject.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {featuredProject.kind}
              </p>
            </div>
            <p className="text-base leading-relaxed text-pretty">
              {featuredProject.description}
            </p>
            <ProjectLinks project={featuredProject} />
          </div>
          <div className="space-y-6">
            {featuredProject.highlights ? (
              <Highlights items={featuredProject.highlights} />
            ) : null}
            <StackList items={featuredProject.stack} />
          </div>
        </div>
      </article>

      <div className="grid gap-4 @3xl:grid-cols-2">
        {otherProjects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col gap-5 border bg-card p-5 sm:p-7"
          >
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {project.kind}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
              {project.description}
            </p>
            <div className="mt-auto space-y-5">
              <StackList items={project.stack} />
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <SectionHeading>Skills</SectionHeading>
      <dl className="border-b">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="grid gap-x-16 gap-y-2 border-t py-4 @2xl:grid-cols-[11rem_1fr]"
          >
            <dt className="text-sm font-semibold">{group.title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-foreground px-5 py-12 text-background sm:px-10 sm:py-16"
    >
      <h2 className="text-3xl font-semibold tracking-tight text-balance @2xl:text-5xl">
        Let&apos;s work together
      </h2>
      <p className="mt-4 max-w-md text-base leading-relaxed opacity-70">
        Have a project in mind or just want to say hi? Write to me and
        let&apos;s talk.
      </p>
      <TrackedAnchor
        href={`mailto:${siteConfig.email}`}
        event="contact_click"
        eventParams={{ link_id: "email", location: "contact" }}
        className="mt-8 inline-flex max-w-full items-center gap-2.5 text-base font-medium underline decoration-background/40 underline-offset-4 transition-colors hover:decoration-background @2xl:text-xl"
      >
        <MailIcon aria-hidden="true" className="size-5 shrink-0" />
        <span className="min-w-0 break-words">{siteConfig.email}</span>
      </TrackedAnchor>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <ExternalLink
          href={siteConfig.linkedin}
          linkId="linkedin"
          location="contact"
        >
          <LinkedInIcon className="size-4" />
          LinkedIn
        </ExternalLink>
        <ExternalLink
          href={siteConfig.github}
          linkId="github"
          location="contact"
        >
          <GitHubIcon className="size-4" />
          GitHub
        </ExternalLink>
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
        >
          <PhoneIcon aria-hidden="true" className="size-4" />
          {siteConfig.phone}
        </a>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <AiChatShell header={<SiteHeader />}>
      {/* Container queries keep the layout right when the chat panel is open. */}
      <main className="@container isolate">
        <Hero />
        <div className="mx-auto max-w-6xl space-y-24 px-4 pt-8 pb-16 sm:px-6 @4xl:space-y-32">
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </div>
      </main>
      <footer className="mx-auto max-w-6xl px-4 pb-8 text-sm text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} {siteConfig.name}
      </footer>
    </AiChatShell>
  );
}
