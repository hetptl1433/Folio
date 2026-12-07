import { Link, Navigate, useParams } from "react-router-dom";

import { DownloadBlock, FirstOpenSteps } from "../components/AppDownload.jsx";
import { appIcons } from "../lib/appAssets.js";
import { appItems } from "../data/portfolio.js";

const card =
  "rounded-[1.75rem] border border-blue-100 bg-white/[0.75] shadow-[0_24px_70px_-52px_rgba(0,114,255,0.8)]";

const Heading = ({ children }) => (
  <h2 className="mb-4 font-poppins text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
    {children}
  </h2>
);

const Bullets = ({ items, className = "" }) => (
  <ul className={`space-y-2 text-[0.95rem] leading-7 text-slate-600 ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-2.5">
        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

export const AppDetail = () => {
  const { slug } = useParams();
  const app = appItems.find((item) => item.slug === slug);

  if (!app) return <Navigate to="/apps" replace />;

  const screenshots = app.screenshots ?? [];

  return (
    <section className="site-anchor max-container pb-16">
      <Link
        to="/apps"
        className="reveal inline-flex items-center gap-1.5 rounded text-sm font-medium text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <span aria-hidden="true">←</span> All apps
      </Link>

      <article className={`reveal mt-6 flex flex-col gap-8 p-6 sm:p-8 lg:flex-row lg:items-start lg:gap-10 ${card}`}>
        <div className="min-w-0 flex-1">
          {appIcons[app.slug] ? (
            <img
              src={appIcons[app.slug]}
              alt=""
              width="256"
              height="256"
              className="h-24 w-24 rounded-[1.5rem] shadow-[0_18px_36px_-20px_rgba(15,23,42,0.7)] sm:h-28 sm:w-28"
            />
          ) : null}
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <h1 className="font-poppins text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              {app.heading ?? app.name}
            </h1>
            {app.stage ? (
              <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-blue-700">
                {app.stage}
              </span>
            ) : null}
          </div>
          {app.tagline ? (
            <p className="mt-2 font-poppins text-lg font-medium text-slate-700">{app.tagline}</p>
          ) : null}
          <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">{app.description}</p>
          <p className="mt-4 text-sm">
            <a
              href={app.sourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap font-medium text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Source on GitHub
            </a>
          </p>
        </div>
        <div className="w-full lg:w-72 lg:shrink-0">
          <DownloadBlock app={app} />
        </div>
      </article>

      {screenshots.length ? (
        <section className="reveal mt-12" aria-labelledby="app-screenshots">
          <h2 id="app-screenshots" className="mb-4 font-poppins text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
            Screenshots
          </h2>
          {/* On wide screens the shots share one row at the same height: each figure grows
              in proportion to its aspect ratio, so a small dialog never outsizes the main window. */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            {screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="min-w-0 lg:[flex:var(--shot-ratio)_1_0%]"
                style={{ "--shot-ratio": shot.width / shot.height }}
              >
                <a
                  href={shot.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.5)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </a>
                {shot.caption ? (
                  <figcaption className="mt-2 text-sm text-slate-500">{shot.caption}</figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {app.features?.length ? (
        <section className="reveal mt-12">
          <Heading>What it does</Heading>
          <Bullets items={app.features} className="max-w-3xl" />
        </section>
      ) : null}

      {app.details?.length ? (
        <section className="reveal mt-12 grid gap-4 md:grid-cols-2">
          {app.details.map((group) => (
            <div key={group.title} className={`p-6 ${card}`}>
              <h3 className="mb-3 font-poppins text-lg font-semibold text-slate-900">{group.title}</h3>
              <Bullets items={group.items} />
            </div>
          ))}
        </section>
      ) : null}

      {app.releaseNotes?.length ? (
        <section className="reveal mt-12">
          <Heading>What&apos;s new in {app.version}</Heading>
          <Bullets items={app.releaseNotes} className="max-w-3xl" />
        </section>
      ) : null}

      {app.installSteps?.length ? (
        <section className="reveal mt-12">
          <Heading>Install</Heading>
          <ol className="max-w-3xl list-decimal space-y-2 pl-5 text-[0.95rem] leading-7 text-slate-600 marker:font-semibold marker:text-blue-600">
            {app.installSteps.map((step) => (
              <li key={step} className="pl-1">
                {step}
              </li>
            ))}
          </ol>
          {app.notarized ? null : (
            <div className="max-w-xl">
              <FirstOpenSteps app={app} />
            </div>
          )}
        </section>
      ) : null}

      {app.requirements?.length ? (
        <section className="reveal mt-12">
          <Heading>Requirements</Heading>
          <Bullets items={app.requirements.map(capitalize)} className="max-w-3xl" />
        </section>
      ) : null}

      {app.questions?.length ? (
        <section className="reveal mt-12">
          <Heading>Frequently asked questions</Heading>
          <dl className="max-w-3xl space-y-6">
            {app.questions.map(({ question, answer }) => (
              <div key={question}>
                <dt className="font-poppins text-base font-semibold text-slate-900">{question}</dt>
                <dd className="mt-1 text-[0.95rem] leading-7 text-slate-600">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
    </section>
  );
};

export default AppDetail;
