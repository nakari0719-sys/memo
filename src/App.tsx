import { useMemo, useState } from "react";
import type { Memo, MemoInput } from "./types";
import { Header } from "./components/Header";
import { MemoEditor } from "./components/MemoEditor";
import { MemoList } from "./components/MemoList";
import { SearchBar } from "./components/SearchBar";
import { TagFilter } from "./components/TagFilter";
import { useLocalStorageMemos } from "./hooks/useLocalStorageMemos";

function matchesSearch(memo: Memo, searchText: string): boolean {
  const normalizedSearchText = searchText.trim().toLowerCase();

  if (normalizedSearchText === "") {
    return true;
  }

  const searchableText = [
    memo.title,
    memo.body,
    ...memo.tags,
  ]
    .join(" ")
    .toLowerCase();

  return searchableText.includes(normalizedSearchText);
}

function App() {
  const { memos, addMemo, updateMemo, deleteMemo } = useLocalStorageMemos();
  const [searchText, setSearchText] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [editingMemo, setEditingMemo] = useState<Memo | null>(null);

  const allTags = useMemo(() => {
    return Array.from(new Set(memos.flatMap((memo) => memo.tags))).sort((a, b) =>
      a.localeCompare(b),
    );
  }, [memos]);

  const filteredMemos = useMemo(() => {
    return memos.filter((memo) => {
      const tagMatches = selectedTag === "" || memo.tags.includes(selectedTag);
      return tagMatches && matchesSearch(memo, searchText);
    });
  }, [memos, searchText, selectedTag]);

  function handleSubmit(input: MemoInput) {
    if (editingMemo) {
      updateMemo(editingMemo.id, input);
      setEditingMemo(null);
      return;
    }

    addMemo(input);
  }

  function handleDelete(id: string) {
    deleteMemo(id);

    if (editingMemo?.id === id) {
      setEditingMemo(null);
    }
  }

  return (
    <div className="min-h-screen bg-notion-surface text-notion-ink">
      <Header memoCount={memos.length} />

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[380px_1fr] lg:py-10">
        <section className="lg:sticky lg:top-6 lg:self-start">
          <MemoEditor
            key={editingMemo?.id ?? "new-memo"}
            editingMemo={editingMemo}
            onSubmit={handleSubmit}
            onCancelEdit={() => setEditingMemo(null)}
          />
        </section>

        <section className="min-w-0 space-y-5">
          <div className="rounded-xl border border-notion-hairline bg-white p-4">
            <SearchBar
              searchText={searchText}
              onSearchTextChange={setSearchText}
            />
            <div className="mt-4">
              <TagFilter
                tags={allTags}
                selectedTag={selectedTag}
                onSelectedTagChange={setSelectedTag}
              />
            </div>
          </div>

          <MemoList
            memos={filteredMemos}
            hasAnyMemo={memos.length > 0}
            onEdit={setEditingMemo}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
