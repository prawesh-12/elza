import Button from "./Button";

export default function SectionHeader({
  title,
  description,
  actionLabel,
  onAction,
  centered = false,
}) {
  return (
    <div
      className={`mb-8 flex flex-col gap-4 sm:flex-row sm:justify-between ${
        centered
          ? "items-center text-center sm:items-center sm:justify-center"
          : "items-start"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-xl"}>
        <h2
          className={`font-serif text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white ${
            centered ? "text-center" : "text-left"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-2 text-sm leading-6 text-[#6B6B6B] dark:text-[#CCCCCC]">
            {description}
          </p>
        ) : null}
      </div>
      {actionLabel ? (
        <Button
          variant="ghost"
          className="px-0 py-0 text-[11px] underline underline-offset-4"
          onClick={onAction}
        >
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
