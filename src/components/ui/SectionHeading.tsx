import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal
      className={`${centered ? "mx-auto flex max-w-3xl flex-col items-center text-center" : "flex max-w-3xl flex-col items-start"} ${className}`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display mt-4 text-3xl sm:text-4xl md:text-[2.85rem]">
        {title}
      </h2>
      {body ? (
        <p className="muted mt-5 max-w-2xl text-base leading-relaxed sm:text-[1.05rem]">
          {body}
        </p>
      ) : null}
    </Reveal>
  );
}
