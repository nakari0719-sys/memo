import { useEffect, useState } from "react";
import type { Memo, MemoInput } from "../types";
import { loadMemos, saveMemos } from "../utils/storage";

function createMemo(input: MemoInput): Memo {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: input.title,
    body: input.body,
    tags: input.tags,
    createdAt: now,
    updatedAt: now,
  };
}

export function useLocalStorageMemos() {
  const [memos, setMemos] = useState<Memo[]>(() => loadMemos());

  useEffect(() => {
    saveMemos(memos);
  }, [memos]);

  function addMemo(input: MemoInput) {
    setMemos((currentMemos) => [createMemo(input), ...currentMemos]);
  }

  function updateMemo(id: string, input: MemoInput) {
    setMemos((currentMemos) =>
      currentMemos.map((memo) =>
        memo.id === id
          ? {
              ...memo,
              title: input.title,
              body: input.body,
              tags: input.tags,
              updatedAt: new Date().toISOString(),
            }
          : memo,
      ),
    );
  }

  function deleteMemo(id: string) {
    setMemos((currentMemos) =>
      currentMemos.filter((memo) => memo.id !== id),
    );
  }

  return {
    memos,
    addMemo,
    updateMemo,
    deleteMemo,
  };
}
