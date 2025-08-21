import { Link, linkOptions } from "@tanstack/react-router";

const links = linkOptions([
  {
    to: "/",
    label: "Home"
  },
  {
    to: "/posts",
    label: "Posts"
  },
  {
    to: "/sign-in",
    label: "Sign In"
  }
]);

export default function Header() {
  return (
    <header className="px-4 h-20 flex gap-2 bg-white text-black justify-between">
      <nav className="flex-1 flex flex-row items-center justify-center divide-x divide-black border-b border-gray-400">
        {links.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className="font-bold px-4"
            activeProps={{
              className: "text-sky-600"
            }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
