import { Link } from "react-router-dom";

import { appIcons } from "../lib/appAssets.js";
import { appItems } from "../data/portfolio.js";

const StagePill = ({ stage }) =>
  stage ? (
    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-blue-700">
      {stage}
    </span>
  ) : null;

const AppCard = ({ app }) => (
  <Link
    to={`/apps/${app.slug}`}
    id={app.slug}
    className="reveal site-anchor group flex h-full flex-col rounded-[1.75rem] border border-blue-100 bg-white/[0.75] p-6 shadow-[0_24px_70px_-52px_rgba(0,114,255,0.8)] transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_28px_70px_-44px_rgba(0,114,255,0.9)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 sm:p-7"
  >
    <div className="flex items-center gap-4">
      {appIcons[app.slug] ? (
        <img
          src={appIcons[app.slug]}
          alt=""
          width="256"
          height="256"
          className="h-16 w-16 shrink-0 rounded-[1rem] shadow-[0_18px_36px_-20px_rgba(15,23,42,0.7)]"
        />
      ) : null}
      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="font-poppins text-2xl font-semibold tracking-tight text-slate-950">{app.name}</h2>
        <StagePill stage={app.stage} />
      </div>
    </div>
    {app.tagline ? (
      <p className="mt-4 font-poppins text-base font-medium text-slate-700">{app.tagline}</p>
    ) : null}
    <p className="mt-2 line-clamp-3 text-[0.95rem] leading-7 text-slate-600">{app.description}</p>
    <p className="mt-4 text-sm text-slate-400">
      {[app.platform, `v${app.version}`].filter(Boolean).join(" · ")}
    </p>
    <span className="mt-auto pt-5 font-poppins text-sm font-semibold text-blue-600 group-hover:text-blue-700">
      View details{" "}
      <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
        →
      </span>
    </span>
  </Link>
);

export const Apps = () => {
  return (
    <section id="apps" className="site-anchor max-container">
      <header className="pb-8 sm:pb-12">
        <h1 className="head-text reveal">
          <span className="blue-gradient_text drop-shadow font-semibold">Apps</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500 reveal sm:text-lg">
          Small tools I&apos;ve built. Free to download.
        </p>
      </header>

      <div className="mb-16 grid gap-6 sm:grid-cols-2">
        {appItems.map((app) => (
          <AppCard key={app.slug} app={app} />
        ))}
        <div className="reveal flex h-full min-h-[14rem] flex-col items-center justify-center rounded-[1.75rem] border-2 border-dashed border-blue-200 bg-white/40 p-6 text-center">
          <p className="font-poppins text-lg font-semibold text-slate-700">More apps on the way</p>
          <p className="mt-1 text-sm text-slate-400">New tools will show up here.</p>
        </div>
      </div>
    </section>
  );
};

export default Apps;
