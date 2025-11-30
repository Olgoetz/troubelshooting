import { Link } from "@tanstack/react-router";

export function Navbar() {
  return (
    <header className="glass sticky bg-white top-0 z-50">
      <nav className="flex flex-row justify-between mx-auto container sm:px-10 px-5 py-4">
        <div className="logo">
          <Link to="/" className="flex flex-row items-center gap-2">
            <div className="w-8 h-8 bg-pink rounded-full"></div>
            <p className="text-xl font-bold italic max-sm:hidden">
              Michaela Süßbauer
            </p>
          </Link>
        </div>

        <ul className="flex flex-row items-center gap-6 list-none">
          <li>
            <Link
              to="/"
              className="hover:text-pink transition-colors duration-200"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/kurse"
              className="hover:text-pink transition-colors duration-200"
            >
              Kurse
            </Link>
          </li>
          <li>
            <Link
              to="/events"
              className="hover:text-pink transition-colors duration-200"
            >
              Events
            </Link>
          </li>
          <li>
            <Link
              to="/ueber-mich"
              className="hover:text-pink transition-colors duration-200"
            >
              Über mich
            </Link>
          </li>
          <li>
            <Link
              to="/kontakt"
              className="hover:text-pink transition-colors duration-200"
            >
              Kontakt
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
