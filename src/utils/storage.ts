import type { Memo } from "../types";

const STORAGE_KEY = "memo-app:memos";

export function loadMemos(): Memo[] {
  try {
    const savedText = localStorage.getItem(STORAGE_KEY);

    if (!savedText) {
      return [];
    }

    const savedMemos = JSON.parse(savedText);
    return Array.isArray(savedMemos) ? savedMemos : [];
  } catch {
    return [];
  }
}

export function saveMemos(memos: Memo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
}
