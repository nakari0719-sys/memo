import { Search } from "lucide-react";

type SearchBarProps = {
  searchText: string;
  onSearchTextChange: (value: string) => void;
};

export function SearchBar({
  searchText,
  onSearchTextChange,
}: SearchBarProps) {
  return (
    <label className="relative block">
      <span className="sr-only">メモを検索</span>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-notion-stone"
        size={18}
        aria-hidden="true"
      />
      <input
        className="h-11 w-full rounded-lg border border-notion-hairline bg-notion-surface py-2 pl-11 pr-4 text-base text-notion-ink outline-none transition focus:border-notion-primary focus:bg-white focus:ring-2 focus:ring-notion-primary/20"
        value={searchText}
        onChange={(event) => onSearchTextChange(event.target.value)}
        placeholder="タイトル・本文・タグで検索"
        type="search"
      />
    </label>
  );
}
