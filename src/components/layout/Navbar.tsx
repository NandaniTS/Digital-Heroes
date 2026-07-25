import Link from "next/link";
import Container from "@/components/common/Container";

const navLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Product",
    href: "/product",
  },
  {
    name: "Pricing",
    href: "/pricing",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  return (
    <header className="border-b">
      <Container>
        <nav
          className="flex h-20 items-center justify-between"
          aria-label="Main navigation"
        >
          {/* Logo */}

          <Link href="/" className="text-xl font-bold">
            Cloud Sync
          </Link>

          {/* Navigation Links */}

          <ul className="hidden gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white hover:bg-gray-600 hover:rounded-md hover:p-2 focus:outline-none focus:ring-2 focus:ring-black"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}

          <Link
            href="/contact"
            className="rounded-lg bg-gray-600 px-5 py-2 text-white focus:outline-none focus:ring-2 focus:ring-black"
          >
            Get Started
          </Link>
        </nav>
      </Container>
    </header>
  );
}
