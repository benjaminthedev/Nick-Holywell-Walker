import Link from "next/link";

const categories = [
  { href: "/video/drama", label: "Drama" },
  { href: "/video/documentary", label: "Documentary" },
  { href: "/video/commercials", label: "Commercials" },
  { href: "/video/other", label: "Other" },
] as const;

export default function DocumentaryPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-6 py-12">
      <h1 className="text-center text-base font-normal tracking-tight text-black sm:text-lg">
        Nick Holywell-Walker | Composer
      </h1>

      <nav className="mt-10 flex flex-wrap items-center justify-center gap-8">
        {categories.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`text-xs font-medium uppercase tracking-[0.2em] hover:opacity-60 ${
              href === "/video/documentary" ? "text-black" : "text-black/70"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>

      <p className="mt-16 max-w-md text-center text-sm text-zinc-500">
        Documentary reels from the original site will go here.
      </p>

      <p className="mt-auto pt-16 text-center text-xs tracking-wide text-zinc-600">
        Nick Holywell-Walker | +44 (0)20 3174 0935 | +44 (0)7976 222 991
      </p>
    </main>
  );
}
