const variantsWithWordmark = new Set(["navbar", "footer"]);

export const BrandMark = ({ variant = "mark" }) => (
  <span className={`brand-lockup brand-lockup--${variant}`} aria-hidden="true">
    <img
      className="brand-mark"
      src="/brand-mark.svg?v=3"
      width="40"
      height="40"
      alt=""
    />
    {variantsWithWordmark.has(variant) && (
      <span className="brand-wordmark">Het Patel</span>
    )}
  </span>
);

export default BrandMark;
