import Image from "next/image";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-6 py-12">
      <h1 className="text-center text-base font-normal tracking-tight text-black sm:text-lg">
        Nick Holywell-Walker | Composer
      </h1>

      <Image
        src="/images/walkman-large-crop.jpg"
        alt="Vintage Walkman mechanism"
        width={606}
        height={481}
        className="mt-10 h-auto w-full max-w-[606px]"
        priority
      />

      <p className="mt-auto pt-16 text-center text-xs tracking-wide text-zinc-600">
        Nick Holywell-Walker | +44 (0)20 3174 0935 | +44 (0)7976 222 991
      </p>
    </main>
  );
}
