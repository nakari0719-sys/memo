export function parseTags(tagText: string): string[] {
  return tagText
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .filter((tag, index, tags) => tags.indexOf(tag) === index);
}

export function formatTags(tags: string[]): string {
  return tags.join(", ");
}
