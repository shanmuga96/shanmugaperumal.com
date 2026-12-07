import Link from "next/link";
import Card from "@/components/ui/Card";
import { projects } from "@/data/projects";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900";

// Tags shown per card; the full list lives on /projects.
const TAG_LIMIT = 4;

const featured = projects.filter( ( project ) => project.highlight );

export default function SelectedWork ()
{
  return (
    <section aria-labelledby="selected-work-heading" className="py-12 sm:py-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 sm:text-sm sm:tracking-[0.28em]">
            Selected work
          </p>
          <h2
            id="selected-work-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl"
          >
            A few things I&apos;ve built.
          </h2>
        </div>
        <Link
          href="/projects"
          className={ `self-start rounded-sm text-sm font-medium text-neutral-600 underline-offset-4 transition-colors hover:text-neutral-950 hover:underline sm:self-auto ${ focusRing }` }
        >
          All projects <span aria-hidden="true">→</span>
        </Link>
      </div>

      <ul className="mt-8 grid gap-6 lg:grid-cols-3">
        { featured.map( ( project ) => (
          <li key={ project.title }>
            <Card>
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-neutral-900 sm:text-xl">
                { project.title }
              </h3>

              <p className="mt-3 text-base leading-7 text-neutral-600">
                { project.highlight }
              </p>

              <ul aria-label="Skills and tools" className="mt-6 flex flex-wrap gap-2">
                { project.tech.slice( 0, TAG_LIMIT ).map( ( item ) => (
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
                </div>
              ) }
            </Card>
          </li>
        ) ) }
      </ul>
    </section>
  );
}
