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
    <nav className="w-full">
      <ul className="mx-auto flex max-w-4xl flex-wrap items-center justify-center px-4 py-5">
        {links.map(({ href, label }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-11 items-center px-5 text-[15px] font-light uppercase tracking-[0.03em] transition-colors hover:text-black ${
                  isActive
                    ? "text-black underline decoration-1 underline-offset-[7px]"
                    : "text-[#1c1c1c]"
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
