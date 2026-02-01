import { Routes, Route, Outlet, Link } from "react-router-dom";
import Home from "./pages/Home";
import ListPage from "./pages/ListPage";

const LIST_ROUTES = [
  { path: "movies", type: "movie" as const },
  { path: "shows", type: "show" as const },
  { path: "recipes", type: "recipe" as const },
  { path: "books", type: "book" as const },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <header className="mb-8">
          <Link to="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600">
            iList
          </Link>
          <p className="mt-1 text-sm text-gray-500">Lists for movies, shows, recipes & books</p>
        </header>

        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            {LIST_ROUTES.map(({ path, type }) => (
              <Route key={path} path={path} element={<ListPage type={type} />} />
            ))}
            <Route path="*" element={<NoMatch />} />
          </Route>
        </Routes>
      </div>
    </div>
  );
}

function Layout() {
  return (
    <div>
      <nav className="mb-8 flex flex-wrap gap-2 border-b border-gray-200 pb-4">
        <Link
          to="/"
          className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        >
          Home
        </Link>
        <Link
          to="/movies"
          className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        >
          Movies
        </Link>
        <Link
          to="/shows"
          className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        >
          Shows
        </Link>
        <Link
          to="/recipes"
          className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        >
          Recipes
        </Link>
        <Link
          to="/books"
          className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        >
          Books
        </Link>
      </nav>
      <Outlet />
    </div>
  );
}

function NoMatch() {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 text-center">
      <h2 className="text-lg font-medium text-gray-900">Page not found</h2>
      <p className="mt-2 text-sm text-gray-600">
        <Link to="/" className="text-blue-600 hover:underline">
          Go home
        </Link>
      </p>
    </div>
  );
}
