import type { Memo } from "../types";
import { EmptyState } from "./EmptyState";
import { MemoCard } from "./MemoCard";

type MemoListProps = {
  memos: Memo[];
  hasAnyMemo: boolean;
  onEdit: (memo: Memo) => void;
  onDelete: (id: string) => void;
};

export function MemoList({
  memos,
  hasAnyMemo,
  onEdit,
  onDelete,
}: MemoListProps) {
  if (memos.length === 0) {
    return <EmptyState hasAnyMemo={hasAnyMemo} />;
  }

  return (
    <div className="grid gap-4">
      {memos.map((memo) => (
        <MemoCard
          key={memo.id}
          memo={memo}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
