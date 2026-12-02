import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    href: "/video/documentary",
    label: "Documentary",
    src: "/images/wf-ibex.jpg",
    alt: "Documentary still — mountain landscape",
    width: 300,
    height: 170,
  },
  {
    href: "/video/drama",
    label: "Drama",
    src: "/images/segolia-intimidation.jpg",
    alt: "Drama still — figures in a modern building",
    width: 300,
    height: 170,
  },
  {
    href: "/video/other",
    label: "Other",
    src: "/images/imagination-trailer.jpg",
    alt: "Other still — profile against a bright sky",
    width: 300,
    height: 170,
  },
  {
    href: "/video/commercials",
    label: "Commercials",
    src: "/images/peroni.jpg",
    alt: "Commercials still — Peroni beer table setting",
    width: 276,
    height: 155,
  },
] as const;

export default function VideoPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-6 py-12">
      <h1 className="text-center text-base font-normal tracking-tight text-black sm:text-lg">
        Nick Holywell-Walker | Composer
      </h1>

      <ul className="mt-12 grid w-full max-w-[600px] grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
        {categories.map(({ href, label, src, alt, width, height }) => (
          <li key={href} className="flex flex-col items-center gap-3">
            <Link href={href} className="block w-full transition-opacity hover:opacity-80">
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                className="h-auto w-full"
              />
            </Link>
            <Link
              href={href}
              className="text-xs font-medium uppercase tracking-[0.2em] text-black hover:opacity-60"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-auto pt-16 text-center text-xs tracking-wide text-zinc-600">
        Nick Holywell-Walker | +44 (0)20 3174 0935 | +44 (0)7976 222 991
      </p>
    </main>
  );
}
