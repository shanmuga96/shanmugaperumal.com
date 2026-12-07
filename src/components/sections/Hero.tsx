import Link from "next/link";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900";

export default function Hero ()
{
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-[60vh] flex-col justify-center py-12 sm:min-h-[70vh] sm:py-16 lg:py-24"
    >
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 sm:text-sm sm:tracking-[0.28em]">
        Senior full stack developer · Frontend or backend · Rijswijk, NL
      </p>

      <h1
        id="hero-heading"
        className="mt-4 text-[2rem] font-semibold leading-tight tracking-tight text-neutral-900 sm:text-6xl lg:text-7xl"
      >
        Shanmugaperumal Seenivasan
      </h1>

      <p className="mt-3 max-w-3xl text-xl leading-snug tracking-tight text-neutral-500 sm:mt-4 sm:text-3xl lg:text-4xl">
        I modernise live products without stopping the business, and I write about the work.
      </p>

      <p className="mt-8 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
        Eight years across TypeScript and Java: React, Angular, Node.js and Spring Boot, on
        PostgreSQL, MongoDB and Redis, deployed on AWS. I&apos;ve led a monolith-to-microservices
        migration, built Spring Boot APIs in production, and picked up Perl at Booking.com when
        the work needed it. I&apos;m comfortable owning either end of the stack.
      </p>

      <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
        Outside of code, I write honest essays about life abroad and technical interviews,
        and Tamil poems about people, memories and small moments. To me they&apos;re the same
        habit: pay attention, break it down, say it clearly.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link
          href="/projects"
          className={ `rounded-full bg-neutral-900 px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-neutral-700 ${ focusRing }` }
        >
          View Projects
        </Link>
        <Link
          href="/writing"
          className={ `rounded-full border border-neutral-300 px-5 py-3 text-center text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900 ${ focusRing }` }
        >
          Explore Writing
        </Link>
        <Link
          href="/about"
          className={ `rounded-sm px-1 py-3 text-center text-sm font-medium text-neutral-600 underline-offset-4 transition-colors hover:text-neutral-950 hover:underline sm:ml-2 ${ focusRing }` }
        >
          More about me →
        </Link>
      </div>
    </section>
  );
}
