
type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  level?: "h1" | "h2";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  level = "h2",
}: SectionHeadingProps) {
  const headingStyles =
    "text-3xl font-bold leading-tight text-[#14583F] md:text-4xl";

  return (
    <div
      className={`max-w-3xl ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#B63824]">
          {eyebrow}
        </p>
      )}

      {level === "h1" ? (
        <h1 className={headingStyles}>{title}</h1>
      ) : (
        <h2 className={headingStyles}>{title}</h2>
      )}

      {description && (
        <p className="mt-4 text-base leading-7 text-[#192E25] md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
