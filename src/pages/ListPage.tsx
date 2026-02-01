import { useState, useEffect } from "react";
import type { ListType } from "../api";
import { getItems, addItem, deleteItem, type ListItem } from "../api";

const LABELS: Record<ListType, string> = {
  movie: "Movies",
  show: "Shows",
  recipe: "Recipes",
  book: "Books",
};

type Props = { type: ListType };

export default function ListPage({ type }: Props) {
  const [items, setItems] = useState<ListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getItems(type);
      setItems(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [type]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    setSubmitting(true);
    setError(null);
    try {
      const added = await addItem(type, t, notes.trim() || undefined);
      setItems((prev) => [added, ...prev]);
      setTitle("");
      setNotes("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete");
    }
  };

  const label = LABELS[type];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">{label}</h2>
      <p className="text-sm text-gray-600">
        Add {label.toLowerCase()} you want to remember for later.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3 max-w-md">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={type === "movie" ? "e.g. Dune Part Two" : type === "book" ? "e.g. Project Hail Mary" : `e.g. ${label} title`}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            disabled={submitting}
          />
        </div>
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
            Notes (optional)
          </label>
          <input
            id="notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Who recommended it, where to find it..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            disabled={submitting}
          />
        </div>
        <button
          type="submit"
          disabled={submitting || !title.trim()}
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
        >
          {submitting ? "Adding…" : "Add"}
        </button>
      </form>

      {error && (
        <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-gray-500">No items yet. Add one above.</p>
      ) : (
        <ul className="divide-y divide-gray-200 rounded-md border border-gray-200">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-3 px-4 py-3"
            >
              <div className="min-w-0 flex-1">
                <p className="font-medium text-gray-900">{item.title}</p>
                {item.notes && (
                  <p className="mt-0.5 text-sm text-gray-600">{item.notes}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="shrink-0 rounded px-2 py-1 text-sm text-red-600 hover:bg-red-50"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
