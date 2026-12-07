import type { Metadata } from "next";
import Card from "@/components/ui/Card";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Shanmugaperumal Seenivasan",
  description:
    "Projects by Shanmugaperumal Seenivasan: modernising live platforms, compliance work for a global company, security, accessibility, enterprise integrations and data dashboards.",
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900";

export default function ProjectsPage ()
{
  return (
    <section aria-labelledby="projects-heading" className="py-16">
      <p className="text-sm font-medium uppercase tracking-[0.28em] text-neutral-500">
        Projects
      </p>
      <h1
        id="projects-heading"
        className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900"
      >
        What I&apos;ve built, and what I bring to a team.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-neutral-600">
        I&apos;ve worked inside a large international company and in small startups. That taught me two
        things: hold your code to a high standard, and don&apos;t wait to be told what to do. Here&apos;s
        what that looks like in practice.
      </p>

      <ul className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-2">
        { projects.map( ( project ) => (
          <li key={ project.title }>
            <Card>
              <h2 className="text-xl font-semibold leading-snug tracking-tight text-neutral-900 sm:text-2xl">
                { project.title }
              </h2>

              <p className="mt-4 text-base leading-7 text-neutral-600">
                { project.summary }
              </p>

              <p className="mt-6 border-l-2 border-neutral-900 pl-4 text-base leading-7 text-neutral-900">
                <span className="font-semibold">For your team: </span>
                { project.forYourTeam }
              </p>

              <ul aria-label="Skills and tools" className="mt-6 flex flex-wrap gap-2">
                { project.tech.map( ( item ) => (
                  <li
                    key={ item }
                    className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700"
                  >
                    { item }
                  </li>
                ) ) }
              </ul>

              { project.link && (
                <div className="mt-auto pt-6">
                  <a
                    href={ project.link.href }
                    target="_blank"
                    rel="noopener noreferrer"
                    className={ `inline-flex items-center gap-1 rounded-sm text-sm font-medium text-neutral-900 underline-offset-4 transition-colors hover:underline ${ focusRing }` }
                  >
                    { project.link.label }
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  { project.note && (
                    <p className="mt-2 text-sm text-neutral-500">{ project.note }</p>
                  ) }
                </div>
              ) }
            </Card>
          </li>
        ) ) }
      </ul>
    </section>
  );
}
