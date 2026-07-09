import { FormEvent, useState } from "react";
import { Plus, Save } from "lucide-react";
import type { Memo, MemoInput } from "../types";
import { formatTags, parseTags } from "../utils/tags";

type MemoEditorProps = {
  editingMemo: Memo | null;
  onSubmit: (input: MemoInput) => void;
  onCancelEdit: () => void;
};

export function MemoEditor({
  editingMemo,
  onSubmit,
  onCancelEdit,
}: MemoEditorProps) {
  const [title, setTitle] = useState(editingMemo?.title ?? "");
  const [body, setBody] = useState(editingMemo?.body ?? "");
  const [tagText, setTagText] = useState(
    editingMemo ? formatTags(editingMemo.tags) : "",
  );

  const isEditing = editingMemo !== null;
  const canSubmit = title.trim() !== "" || body.trim() !== "";

  function clearForm() {
    setTitle("");
    setBody("");
    setTagText("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    onSubmit({
      title: title.trim() || "無題",
      body: body.trim(),
      tags: parseTags(tagText),
    });

    if (!isEditing) {
      clearForm();
    }
  }

  return (
    <form
      className="rounded-xl border border-notion-hairline bg-white p-5 shadow-workspace"
      onSubmit={handleSubmit}
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-notion-ink">
            {isEditing ? "メモを編集" : "新しいメモ"}
          </h2>
          <p className="mt-1 text-sm text-notion-steel">
            タイトル、本文、カンマ区切りのタグを入力できます。
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-notion-charcoal">
            タイトル
          </span>
          <input
            className="h-11 w-full rounded-lg border border-notion-hairlineStrong bg-white px-4 text-base text-notion-ink outline-none transition focus:border-notion-primary focus:ring-2 focus:ring-notion-primary/20"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="会議メモ"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-notion-charcoal">
            本文
          </span>
          <textarea
            className="min-h-36 w-full resize-y rounded-lg border border-notion-hairlineStrong bg-white px-4 py-3 text-base leading-7 text-notion-ink outline-none transition focus:border-notion-primary focus:ring-2 focus:ring-notion-primary/20"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="ここにメモを書きます"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-notion-charcoal">
            タグ
          </span>
          <input
            className="h-11 w-full rounded-lg border border-notion-hairlineStrong bg-white px-4 text-base text-notion-ink outline-none transition focus:border-notion-primary focus:ring-2 focus:ring-notion-primary/20"
            value={tagText}
            onChange={(event) => setTagText(event.target.value)}
            placeholder="仕事, アイデア, 個人"
          />
        </label>
      </div>

      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {isEditing && (
          <button
            className="rounded-lg border border-notion-hairlineStrong px-4 py-2 text-sm font-medium text-notion-ink transition hover:bg-notion-surface"
            type="button"
            onClick={onCancelEdit}
          >
            キャンセル
          </button>
        )}
        <button
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-notion-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-notion-primaryPressed disabled:bg-notion-hairline disabled:text-notion-stone"
          type="submit"
          disabled={!canSubmit}
        >
          {isEditing ? <Save size={16} /> : <Plus size={16} />}
          {isEditing ? "変更を保存" : "メモを追加"}
        </button>
      </div>
    </form>
  );
}
