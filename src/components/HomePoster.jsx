// Frames from the live scene, with separate framing for portrait and landscape.
export const HomePoster = () => (
  <picture className="pointer-events-none absolute inset-0 block h-full w-full" aria-hidden="true">
    <source media="(max-aspect-ratio: 4/5)" srcSet="/island-flight-mobile.webp" />
    <img
      src="/island-flight-desktop.webp"
      alt=""
      fetchPriority="high"
      className="h-full w-full object-cover"
    />
  </picture>
);
