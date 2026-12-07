import type { ReactNode } from "react";

interface CardProps
{
  children: ReactNode;
  className?: string;
}

export default function Card ( { children, className = "" }: CardProps )
{
  return (
    <article className={ `flex h-full flex-col rounded-2xl border border-neutral-200 p-6 sm:p-8 ${ className }` }>
      { children }
    </article>
  );
}
