import Image from "next/image";

const paragraphs = [
  "Nick Holywell-Walker started playing music aged five on a dilapidated family piano, and had the tenacity to keep playing long after he had been asked to stop. After his grandma blew his mind by leaving gatefold red vinyl copy of the Beatles 62-66 lying around for him to discover, his obsession with record players, speakers and microphones started to germinate. Stereophonic sound had stolen his heart.",
  "In his early teens he heard Kraftwerk and Depeche Mode which, along with the plundering of his oldest brother's vinyl collection for gems, inspired him to buy his first synthesiser, from the back pages of the NME. Self-funded forays into recording studios were regular in his teenage years, along with synth-driven live shows. Aged 18, he recorded his first full studio album, selling his VW beetle to pay the studio bill.",
  "After apprenticing as a 'tape-op' in a small Suffolk studio, where artists such as Roger Eno and Hank Wangford would record, he moved to London in 1993 to become a full-time assistant engineer and synth programmer, catching the last days of analogue tape machines just as computers started to arrive as serious recording tools.",
  'After "staying awake for almost the entire of 1993" in a legendary 24-hour studio on Holloway Road, called Vons, he joined highly influential UK band, Killing Joke, in 1994 for what was to become more than a decade of live shows and album projects around the globe. Encouraged by the band\'s frontman, Jaz Coleman, to study orchestration and world music after the two of them working on side projects with artists such as Natascha Atlas and Transglobal Underground, years of immersive self-study followed, and in 1998 Nick was introduced to London music production company, The Music Scultptors, kicking off by arranging the BAFTA award winning animated film "The First Snow of Winter" for the English Chamber Orchestra.',
  "This began a long-term relationship with the ubiquitous Soho based team. Between 1998 and 2004 he was involved in more than 250 projects, from Feature films, Branding campaigns, TV Drama, Commercials and lots, lots more - an immersive and incredibly productive period that further developed Nick's love for his art, bringing with it another level of work-ethic and the adrenaline rush of multiple impending deadlines.",
  "In 2004 he went on to form his own production company, bringing his talents to hundreds of branding, advertising and TV projects, including documentaries, and making a move into drama in 2016, initially alongside award winning UK composer Andy Price (Robin Hood, Law and Order) - fulfilling score production and mix duties on Discovery's epic \"Knightfall\" series, The BBC's award winning cult series \"Wolfblood\" on which he co-composed season 3 and solo composed Seasons 4 and 5.",
  'Most recently, once again alongside Andy Price, Nick has co-written, score produced and mixed seasons 21, 22 and 23 of the BBC\'s long running, forensic drama "Silent Witness"',
  "Based in his beloved North London studio, Nick works in a wide range of music genres, his obsession with musical and sonic craftsmanship being a lifelong quest.",
];

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 py-12">
      <h1 className="text-center text-base font-normal tracking-tight text-black sm:text-lg">
        Nick Holywell-Walker | Composer
      </h1>

      <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
        <Image
          src="/images/nick-highline-crop.jpg"
          alt="Nick Holywell-Walker"
          width={267}
          height={356}
          className="h-auto w-[267px] shrink-0"
          priority
        />

        <div className="space-y-5 text-sm leading-relaxed text-zinc-800 sm:text-[15px]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
      </div>

      <p className="mt-auto pt-16 text-center text-xs tracking-wide text-zinc-600">
        Nick Holywell-Walker | +44 (0)20 3174 0935 | +44 (0)7976 222 991
      </p>
    </main>
  );
}
