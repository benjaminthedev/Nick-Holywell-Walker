import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import {
  getCategoryCover,
  localThumbPath,
  videoCategories,
} from "@/lib/videos";

export default function VideoPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-6 py-12">
      <h1 className="text-center text-base font-normal tracking-tight text-black sm:text-lg">
        Nick Holywell-Walker | Composer
      </h1>

      <ul className="mt-10 grid w-full max-w-[640px] grid-cols-1 justify-center gap-x-10 gap-y-2.5 sm:grid-cols-2">
        {videoCategories.map((category) => {
          const cover = getCategoryCover(category);
          const thumb = localThumbPath(cover.image);

          return (
            <li key={category.slug}>
              <Link
                href={`/video/${category.slug}`}
                className="block py-2.5 text-center no-underline transition-opacity hover:opacity-90"
              >
                {thumb ? (
                  <Image
                    src={thumb}
                    alt=""
                    width={300}
                    height={170}
                    className="mb-5 h-[170px] w-full max-w-[300px] object-cover sm:mx-auto"
                  />
                ) : (
                  <div className="mb-5 h-[170px] w-full max-w-[300px] bg-[#ddd] sm:mx-auto" />
                )}
                <span className="text-[15px] tracking-tight text-black">
                  {category.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <SiteFooter />
    </main>
  );
}
