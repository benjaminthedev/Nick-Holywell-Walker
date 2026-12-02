import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import VideoCategoryNav from "@/components/VideoCategoryNav";
import VideoGrid from "@/components/VideoGrid";
import { getCategory, videoCategories } from "@/lib/videos";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return videoCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  return {
    title: `${category.name} · Nick Holywell-Walker | Composer`,
    description: category.sub,
  };
}

export default async function VideoCategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-6 py-12">
      <h1 className="text-center text-base font-normal tracking-tight text-black sm:text-lg">
        Nick Holywell-Walker | Composer
      </h1>

      <div className="mt-10 w-full">
        <VideoCategoryNav activeSlug={category.slug} />
        <VideoGrid videos={category.videos} />
      </div>

      <SiteFooter />
    </main>
  );
}
