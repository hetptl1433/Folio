import { fileType } from "../lib/appAssets.js";

// macOS blocks the first open of a download that Apple has not notarized.
// These steps match what macOS 15 and later show.
export const FirstOpenSteps = ({ name }) => (
  <details className="mt-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-left text-xs leading-5 text-amber-900">
    <summary className="cursor-pointer select-none font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
      Not notarized yet: how to open it
    </summary>
    <ol className="mt-2 list-decimal space-y-1 pl-4">
      <li>Open {name} from Applications. When macOS says it can&apos;t verify it, click Done.</li>
      <li>Go to System Settings → Privacy &amp; Security and scroll down.</li>
      <li>Click Open Anyway next to {name} and confirm. You only do this once.</li>
    </ol>
  </details>
);

export const NotarizedNote = () => (
  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 10.5 3.2 3.2L15 6.5" />
    </svg>
    Notarized by Apple
  </p>
);

export const DownloadBlock = ({ app }) => {
  const { download } = app;

  return (
    <div>
      <a
        href={download.href}
        download={download.fileName}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#086df5] to-[#08a6f6] px-5 py-3 font-poppins font-semibold text-white shadow-[0_16px_34px_-16px_rgba(8,109,245,0.9)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
        aria-label={`Download ${app.name} ${app.version} for Mac (${fileType(download.fileName)}, ${download.size})`}
        data-burst
      >
        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 3.5v9m0 0-3.5-3.5M10 12.5l3.5-3.5M4 16.5h12" />
        </svg>
        Download for Mac
      </a>
      <p className="mt-2 text-xs text-slate-400">
        Version {app.version} · {fileType(download.fileName)} · {download.size}
      </p>
      <p className="mt-1 text-xs text-slate-500">{download.hint}</p>
      {app.notarized ? <NotarizedNote /> : <FirstOpenSteps name={app.name} />}
    </div>
  );
};
