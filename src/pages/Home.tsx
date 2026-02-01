import { Link } from "react-router-dom";

const links = [
  { to: "/movies", label: "Movies", emoji: "🎬" },
  { to: "/shows", label: "Shows", emoji: "📺" },
  { to: "/recipes", label: "Recipes", emoji: "🍳" },
  { to: "/books", label: "Books", emoji: "📚" },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Your lists</h2>
      <p className="text-gray-600">
        Save movies, shows, recipes, and books you get recommended so you can
        find them later.
      </p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {links.map(({ to, label, emoji }) => (
          <li key={to}>
            <Link
              to={to}
              className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-900 shadow-sm hover:border-blue-300 hover:bg-blue-50/50"
            >
              <span className="text-2xl">{emoji}</span>
              <span className="font-medium">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
