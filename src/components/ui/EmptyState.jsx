import Button from "./Button";

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="panel flex min-h-72 flex-col items-center justify-center gap-4 px-6 py-10 text-center">
      {Icon ? (
        <div className="border border-black p-4 text-black dark:border-white dark:text-white">
          <Icon size={28} />
        </div>
      ) : null}
      <div className="space-y-2">
        <h3 className="font-serif text-3xl font-bold">{title}</h3>
        <p className="max-w-md text-sm text-[#6B6B6B] dark:text-[#CCCCCC]">{description}</p>
      </div>
      {actionLabel ? <Button onClick={onAction}>{actionLabel}</Button> : null}
    </div>
  );
}
