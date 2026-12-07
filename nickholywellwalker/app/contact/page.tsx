import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center px-6 py-12">
      <h1 className="text-center text-base font-normal tracking-tight text-black sm:text-lg">
        Nick Holywell-Walker | Composer
      </h1>

      <div className="mt-10 flex w-full flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-center sm:gap-12">
        <Image
          src="/images/walkman-contact.jpg"
          alt="Vintage Walkman mechanism"
          width={293}
          height={233}
          className="h-auto w-full max-w-[293px] shrink-0"
          priority
        />

        <ContactForm accessKey={accessKey} />
      </div>

      <p className="mt-auto pt-16 text-center text-xs tracking-wide text-zinc-600">
        Nick Holywell-Walker | +44 (0)20 3174 0935 | +44 (0)7976 222 991
      </p>
    </main>
  );
}
