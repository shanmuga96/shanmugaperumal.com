import Link from "next/link";
import Card from "@/components/ui/Card";
import { writing } from "@/data/writing";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900";

const featured = writing.filter( ( entry ) => entry.homepage );

export default function SelectedWriting ()
{
  if ( featured.length === 0 )
  {
    return null;
  }

  return (
    <section aria-labelledby="selected-writing-heading" className="py-12 sm:py-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 sm:text-sm sm:tracking-[0.28em]">
            Selected writing
          </p>
          <h2
            id="selected-writing-heading"
            className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl"
          >
            A few things I&apos;ve written.
          </h2>
        </div>
        <Link
          href="/writing"
          className={ `self-start rounded-sm text-sm font-medium text-neutral-600 underline-offset-4 transition-colors hover:text-neutral-950 hover:underline sm:self-auto ${ focusRing }` }
        >
          All writing <span aria-hidden="true">→</span>
        </Link>
      </div>

      <ul className="mt-8 grid gap-6 lg:grid-cols-2">
        { featured.map( ( entry ) => (
          <li key={ entry.href }>
            <Card>
              <p className="text-sm font-medium text-neutral-500">
                { entry.series ? `${ entry.category } · ${ entry.series.name }` : entry.category }
              </p>

              <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-neutral-900 sm:text-xl">
                { entry.title }
              </h3>

              <p className="mt-3 line-clamp-3 text-base leading-7 text-neutral-600">
                { entry.excerpt }
              </p>

              <div className="mt-auto pt-6">
                <a
                  href={ entry.href }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ `Read "${ entry.title }" on ${ entry.platform } (opens in a new tab)` }
                  className={ `inline-flex items-center gap-1 rounded-sm text-sm font-medium text-neutral-900 underline-offset-4 transition-colors hover:underline ${ focusRing }` }
                >
                  Read on { entry.platform }
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Card>
          </li>
        ) ) }
      </ul>
    </section>
  );
}
