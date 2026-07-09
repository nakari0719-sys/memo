type TagBadgeProps = {
  tag: string;
  tone?: "purple" | "orange" | "green";
};

const toneClasses = {
  purple: "bg-notion-lavender text-notion-purpleDeep",
  orange: "bg-notion-peach text-notion-orange",
  green: "bg-notion-mint text-notion-green",
};

export function TagBadge({ tag, tone = "purple" }: TagBadgeProps) {
  return (
    <span
      className={`rounded-md px-2 py-1 text-xs font-semibold ${toneClasses[tone]}`}
    >
      {tag}
    </span>
  );
}
