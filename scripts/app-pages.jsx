import { renderToStaticMarkup } from "react-dom/server";
import { Route, Routes, StaticRouter } from "react-router-dom";
import { Navbar } from "../src/components/Navbar.jsx";
import { appItems } from "../src/data/portfolio.js";
import { AppDetail } from "../src/pages/AppDetail.jsx";
import { Apps } from "../src/pages/Apps.jsx";

const origin = "https://folio-pearl-delta.vercel.app";
const absoluteUrl = (path) => new URL(path, origin).href;

const appPages = [
  {
    path: "/apps",
    title: "Free App Downloads | Het Patel",
    description: "Download free apps by Het Patel, including LidGlow for controlling the Apple logo light on compatible MacBook Pro models.",
  },
  ...appItems.map((app) => ({
    path: "/apps/" + app.slug,
    title: app.searchTitle,
    description: app.searchDescription,
    app,
  })),
];

function renderAppPageHead({ path, title, description, app }) {
  const url = absoluteUrl(path);
  const screenshot = app?.screenshots?.[0];
  const image = screenshot ? absoluteUrl(screenshot.src) : absoluteUrl("/social-preview.png");
  const imageAlt = screenshot?.alt ?? "Het Patel’s portfolio";
  const software = app && {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": url + "#app",
    name: app.name,
    url,
    description: app.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "macOS 15 or later on Apple silicon",
    softwareRequirements: app.compatibility,
    softwareVersion: app.version,
    downloadUrl: absoluteUrl(app.download.href),
    screenshot: app.screenshots.map(({ src }) => absoluteUrl(src)),
    sameAs: app.sourceLink,
    author: { "@type": "Person", name: "Het Patel", url: absoluteUrl("/") },
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", url },
  };

  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="max-image-preview:large" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:image:width" content={screenshot?.width ?? 1200} />
      <meta property="og:image:height" content={screenshot?.height ?? 630} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {software && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(software).replaceAll("<", "\\u003c") }}
        />
      )}
    </>
  );
}

export function renderAppPages() {
  return appPages.map((page) => ({
    path: page.path,
    head: renderAppPageHead(page),
    body: renderToStaticMarkup(
      <StaticRouter location={page.path}>
        <main className="relative" data-prerendered="">
          <Navbar />
          <Routes>
            <Route path="/apps" element={<Apps />} />
            <Route path="/apps/:slug" element={<AppDetail />} />
          </Routes>
        </main>
      </StaticRouter>,
    ),
  }));
}

export function renderSitemap() {
  const paths = ["/", "/about", "/projects", ...appPages.map(({ path }) => path), "/contact"];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((path) => "  <url><loc>" + absoluteUrl(path) + "</loc></url>"),
    "</urlset>",
    "",
  ].join("\n");
}
