import { Link } from "react-router-dom";

import { DownloadBlock } from "../components/AppDownload.jsx";
import { appIcons } from "../lib/appAssets.js";
import { appItems } from "../data/portfolio.js";

const StagePill = ({ stage }) =>
  stage ? (
    <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-blue-700">
      {stage}
    </span>
  ) : null;

// One full-width bar per app: details on the left, the download on the right. The app name is
// a stretched link, so a click anywhere on the card opens the details page; the download column
// sits above that link so its button and "how to open" steps stay usable.
const AppCard = ({ app }) => (
  <article
    id={app.slug}
    className="reveal site-anchor group relative grid gap-6 rounded-[1.75rem] border border-blue-100 bg-white/[0.75] p-6 shadow-[0_24px_70px_-52px_rgba(0,114,255,0.8)] transition duration-200 hover:border-blue-200 hover:shadow-[0_28px_70px_-44px_rgba(0,114,255,0.9)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-center lg:gap-12"
  >
    <div className="min-w-0">
      <div className="flex items-center gap-4">
        {appIcons[app.slug] ? (
          <img
            src={appIcons[app.slug]}
            alt=""
            width="256"
            height="256"
            className="h-16 w-16 shrink-0 rounded-[1rem] shadow-[0_18px_36px_-20px_rgba(15,23,42,0.7)] sm:h-20 sm:w-20 sm:rounded-[1.25rem]"
          />
        ) : null}
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="font-poppins text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            <Link
              to={`/apps/${app.slug}`}
              className="after:absolute after:inset-0 after:rounded-[1.75rem] after:content-[''] focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-blue-300"
            >
              {app.name}
            </Link>
          </h2>
          <StagePill stage={app.stage} />
        </div>
      </div>
      {app.tagline ? (
        <p className="mt-4 font-poppins text-base font-medium text-slate-700 sm:text-lg">{app.tagline}</p>
      ) : null}
      <p className="mt-2 max-w-2xl text-[0.95rem] leading-7 text-slate-600">{app.description}</p>
      <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        {app.platform ? <span className="text-slate-400">{app.platform}</span> : null}
        <span className="font-poppins font-semibold text-blue-600 group-hover:text-blue-700" aria-hidden="true">
          Screenshots and details{" "}
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </p>
    </div>

    <div className="relative z-10 w-full sm:max-w-xs lg:max-w-none">
      <DownloadBlock app={app} />
    </div>
  </article>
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

      <div className="mb-16 grid gap-6">
        {appItems.map((app) => (
          <AppCard key={app.slug} app={app} />
        ))}
      </div>
    </section>
  );
};

export default Apps;
