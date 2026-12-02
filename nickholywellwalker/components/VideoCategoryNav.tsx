import Link from "next/link";
import { videoCategories } from "@/lib/videos";

type Props = {
  activeSlug: string;
};

export default function VideoCategoryNav({ activeSlug }: Props) {
  return (
    <nav aria-label="Video categories">
      <ul className="mb-4 flex flex-wrap items-center justify-center text-xs">
        {videoCategories.map((category) => {
          const isActive = category.slug === activeSlug;

          return (
            <li key={category.slug}>
              <Link
                href={`/video/${category.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-11 items-center px-2.5 uppercase tracking-[0.03em] hover:opacity-70 ${
                  isActive ? "underline underline-offset-[6px]" : ""
                }`}
              >
                {category.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
