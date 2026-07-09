import { FileText, SearchX } from "lucide-react";

type EmptyStateProps = {
  hasAnyMemo: boolean;
};

export function EmptyState({ hasAnyMemo }: EmptyStateProps) {
  const Icon = hasAnyMemo ? SearchX : FileText;

  return (
    <div className="rounded-xl border border-dashed border-notion-hairlineStrong bg-notion-surfaceSoft px-6 py-12 text-center">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-notion-yellowBold text-notion-charcoal">
        <Icon size={22} aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-notion-ink">
        {hasAnyMemo ? "一致するメモがありません" : "まだメモがありません"}
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-notion-steel">
        {hasAnyMemo
          ? "別のキーワードで検索するか、違うタグを選んでください。"
          : "入力欄から最初のメモを作成できます。"}
      </p>
    </div>
  );
}
