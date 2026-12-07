export interface ProjectLink
{
  label: string;
  href: string;
}

export interface Project
{
  title: string;
  // What I did: the proof behind the capability.
  summary: string;
  // What that experience means for a hiring team.
  forYourTeam: string;
  tech: string[];
  // Set on the few projects shown under "Selected work" on the homepage.
  // One sentence: the problem and the outcome, readable in a few seconds.
  highlight?: string;
  link?: ProjectLink;
  // Short caveat shown under the link, e.g. when the live page has changed since.
  note?: string;
}

// Strongest story first. Keep client names out unless they are public and safe to share.
export const projects: Project[] = [
  {
    title: "Modernising a live product",
    summary:
      "In my first month at the company, I proposed moving an industrial platform from a tangled monolith to microservices, then led the move, since scaled to 32 independent services. I proved the approach with an auth and user service MVP, and the rest followed, all while offshore drilling clients kept using the platform every day. Cookie sessions became JWT auth, the code got a clean architecture built on SOLID principles with separate schemas, and the UI was rebuilt in React, on a shared component library of its own. The result: faster deployments, features shipped independently, and stronger security.",
    forYourTeam:
      "Someone who can modernise a live product from the inside, and bring the team along, without stopping the business.",
    tech: [ "React", "TypeScript", "Node.js", "Microservices", "PostgreSQL", "Component library", "JWT auth", "SOLID", "CI/CD" ],
    highlight:
      "In my first month at the company, I proposed and led the move from a monolith to 32 microservices, while clients kept using the platform every day.",
  },
  {
    title: "Trusted with high-stakes work at a global platform",
    summary:
      "I joined Booking.com on a contract to work on an internal tool, picking up Perl for its backend changes. My frontend work earned an extension, and with it the job of building the first version of their content moderation policy page, required under the EU's Digital Services Act in 2023.",
    forYourTeam:
      "I earn trust quickly and deliver compliance work to the review standards of a large international company.",
    tech: [ "React", "TypeScript", "Perl", "EU Digital Services Act" ],
    highlight:
      "On contract at Booking.com, I built the first version of their content moderation policy page, required under the EU's Digital Services Act.",
    link: {
      label: "See the live page on Booking.com",
      href: "https://www.booking.com/content-moderation-policy/overview-page.html",
    },
    note: "I built the first version in 2023. Their team has updated the content since.",
  },
  {
    title: "Tightening security on large platforms",
    summary:
      "Much of my work has been on security: who can sign in, and what they can do once they have. For authentication, I've integrated enterprise single sign-on with PingFederate and Azure AD, with MFA enforced through PingID and Microsoft Authenticator, added multi-factor authentication to a platform's own login, and rebuilt a platform's login around JWT with token rotation. For authorisation, I've built role-based and permission-based access control, choosing the model each platform actually needed.",
    forYourTeam:
      "I can own sign-in and access control end to end: working with the identity systems your company already uses, and giving every user exactly the rights they need.",
    tech: [ "PingFederate", "Azure AD", "SSO", "MFA", "JWT", "RBAC", "Permission-based access" ],
    highlight:
      "I've integrated enterprise SSO with PingFederate and Azure AD, enforced MFA, and built role- and permission-based access control.",
  },
  {
    title: "Accessible software for Dutch municipalities",
    summary:
      "I independently managed a parking and garage management platform used by several Dutch municipalities (gemeentes). On the UI, I raised its accessibility score by more than 35% towards WCAG 2.1, fixed colour contrast across the UI, and built colour themes so each municipality could match its own house style.",
    forYourTeam:
      "I bring WCAG know-how to the team, so public-facing products work for every user and are ready for the European Accessibility Act (in force since June 2025).",
    tech: [ "WCAG 2.1", "Colour contrast", "Theming", "Angular", "TypeScript", "Java", "Spring Boot" ],
  },
  {
    title: "Building blocks and enterprise integrations",
    summary:
      "I break complex processes into small, self-contained building blocks that can be combined in different ways, so one product can serve customers whose workflows differ. Many of those blocks talk to the systems a business already runs on. I've built integrations that execute ABAP functions and programs inside customers' SAP systems, and connected a platform to a client's IBM Maximo asset management system.",
    forYourTeam:
      "I design features as reusable building blocks and connect them to the enterprise systems customers already run, so one product can serve many different workflows.",
    tech: [ "Modular design", "System integration", "SAP", "ABAP", "IBM Maximo", "PostgreSQL", "MongoDB" ],
  },
  {
    title: "Turning big data into dashboards",
    summary:
      "I built dashboards for a large retail chain from their SAP licence data. Nightly CRON jobs on AWS pulled about a million records per run, mapped them across tables and turned them into visuals. I also built a cloud cost dashboard that brings one customer's AWS, Azure and GCP spend into a single view. Its data was served from a Redis cache, which the nightly CRON jobs refreshed on every run.",
    forYourTeam:
      "I build the pipelines and caching behind dashboards, so teams get fast, reliable views of data scattered across systems.",
    tech: [ "AWS", "CRON jobs", "Data pipelines", "MongoDB", "Redis", "Caching", "Azure", "GCP", "Data visualisation" ],
  },
];
