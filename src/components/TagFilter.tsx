type TagFilterProps = {
  tags: string[];
  selectedTag: string;
  onSelectedTagChange: (tag: string) => void;
};

export function TagFilter({
  tags,
  selectedTag,
  onSelectedTagChange,
}: TagFilterProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      <button
        className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
          selectedTag === ""
            ? "border-notion-ink bg-notion-ink text-white"
            : "border-notion-hairline bg-white text-notion-steel hover:border-notion-hairlineStrong hover:text-notion-ink"
        }`}
        type="button"
        onClick={() => onSelectedTagChange("")}
      >
        すべて
      </button>
      {tags.map((tag) => (
        <button
          className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
            selectedTag === tag
              ? "border-notion-ink bg-notion-ink text-white"
              : "border-notion-hairline bg-white text-notion-steel hover:border-notion-hairlineStrong hover:text-notion-ink"
          }`}
          key={tag}
          type="button"
          onClick={() => onSelectedTagChange(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
