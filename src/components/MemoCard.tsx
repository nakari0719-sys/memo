import { Edit3, Trash2 } from "lucide-react";
import type { Memo } from "../types";
import { TagBadge } from "./TagBadge";

type MemoCardProps = {
  memo: Memo;
  onEdit: (memo: Memo) => void;
  onDelete: (id: string) => void;
};

function formatDate(dateText: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateText));
}

export function MemoCard({ memo, onEdit, onDelete }: MemoCardProps) {
  return (
    <article className="rounded-xl border border-notion-hairline bg-white p-5 transition hover:border-notion-hairlineStrong hover:shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-semibold leading-snug text-notion-ink">
            {memo.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-notion-stone">
            更新日時 {formatDate(memo.updatedAt)}
          </p>
        </div>

        <div className="flex shrink-0 gap-1">
          <button
            className="grid h-9 w-9 place-items-center rounded-md text-notion-steel transition hover:bg-notion-surface hover:text-notion-ink"
            type="button"
            onClick={() => onEdit(memo)}
            aria-label={`${memo.title}を編集`}
            title="編集"
          >
            <Edit3 size={16} />
          </button>
          <button
            className="grid h-9 w-9 place-items-center rounded-md text-notion-steel transition hover:bg-notion-rose hover:text-red-700"
            type="button"
            onClick={() => onDelete(memo.id)}
            aria-label={`${memo.title}を削除`}
            title="削除"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {memo.body && (
        <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-notion-charcoal">
          {memo.body}
        </p>
      )}

      {memo.tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {memo.tags.map((tag, index) => (
            <TagBadge
              key={tag}
              tag={tag}
              tone={index % 3 === 0 ? "purple" : index % 3 === 1 ? "orange" : "green"}
            />
          ))}
        </div>
      )}
    </article>
  );
}
