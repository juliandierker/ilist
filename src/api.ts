export type ListType = "movie" | "show" | "recipe" | "book";

export interface ListItem {
  id: number;
  type: ListType;
  title: string;
  notes: string | null;
  created_at: string;
}

const base = "";

export async function getItems(type?: ListType): Promise<ListItem[]> {
  const url = type ? `${base}/api/items?type=${type}` : `${base}/api/items`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to load items");
  return res.json();
}

export async function addItem(
  type: ListType,
  title: string,
  notes?: string
): Promise<ListItem> {
  const res = await fetch(`${base}/api/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, title, notes: notes || null }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error ?? "Failed to add item");
  }
  return res.json();
}

export async function deleteItem(id: number): Promise<void> {
  const res = await fetch(`${base}/api/items/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete item");
}
