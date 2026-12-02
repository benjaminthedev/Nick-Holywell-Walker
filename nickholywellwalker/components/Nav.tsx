"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/video", label: "Video" },
  { href: "/audio", label: "Audio" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="w-full bg-white">
      <ul className="mx-auto flex max-w-4xl items-center justify-center gap-10 px-6 py-6 sm:gap-14 md:gap-20">
        {links.map(({ href, label }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <li key={href}>
              <Link
                href={href}
                className={`text-[11px] font-medium uppercase tracking-[0.22em] transition-opacity hover:opacity-60 sm:text-xs ${
                  isActive ? "text-black opacity-100" : "text-black/80"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
