import { NotebookPen } from "lucide-react";

type HeaderProps = {
  memoCount: number;
};

export function Header({ memoCount }: HeaderProps) {
  return (
    <header className="border-b border-notion-hairline bg-notion-canvas">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-notion-ink text-white">
            <NotebookPen size={20} aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-semibold leading-tight text-notion-ink">
              メモ帳
            </h1>
            <p className="text-sm text-notion-steel">
              {memoCount}件のメモを保存中
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
