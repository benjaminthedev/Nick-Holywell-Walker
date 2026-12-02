export type VideoItem = {
  title: string;
  vimeoId: string;
  hash: string;
  image?: string;
  caption?: string;
};

export type VideoCategory = {
  slug: "drama" | "documentary" | "commercials" | "other";
  name: string;
  cover?: string;
  sub: string;
  videos: VideoItem[];
};

const WF = "Wild France with Ray Mears";

export const videoCategories: VideoCategory[] = [
  {
    slug: "drama",
    name: "Drama",
    sub: "Cues from Silent Witness, Wolfblood and other TV drama.",
    videos: [
      { title: "Sally’s sea walk", vimeoId: "884530664", hash: "3f04f6742b" },
      {
        title: "Jack’s dad dies",
        vimeoId: "866016842",
        hash: "2fea7d892f",
        image: "d-jacks-dad",
        caption: "Silent Witness Season 25 - Episode 6|Jack’s Dad dies",
      },
      { title: "Prison riot", vimeoId: "884539059", hash: "b182dcee0f" },
      {
        title: "Crash site",
        vimeoId: "401033202",
        hash: "4d742a69d8",
        image: "d-crash-site",
        caption:
          "Silent Witness Season 23 - Episode 9|Crash site|Dark, ambient atmosphere",
      },
      {
        title: "Alex is the killer",
        vimeoId: "325420250",
        hash: "d130f21458",
        image: "d-bomb-factory",
        caption:
          "Silent Witness Season 22 - Episode 8|Alex is the killer.|Dark ticking clock drama - hybrid orchestral",
      },
      {
        title: "Nikki in woods with gunman",
        vimeoId: "326388928",
        hash: "6c61a85eb6",
        image: "d-nikki-woods",
        caption: "Silent Witness|Nikki in woods with gunman",
      },
      {
        title: "Nikki runs into danger",
        vimeoId: "397133457",
        hash: "d10accc13a",
        image: "d-nikki-danger",
        caption:
          "Silent Witness Season 23 - Episode 10|Nikki runs into danger|Action, dark storytelling",
      },
      {
        title: "Journey to Blydissiad",
        vimeoId: "325455437",
        hash: "b1b4501d5c",
        image: "d-blydissiad",
        caption:
          "WolfBlood Season 4|CBBC/Wolfblood Productions|Heroic Journey to Blydissiad",
      },
      {
        title: "Intense race against time",
        vimeoId: "325420308",
        hash: "26a8552614",
        image: "d-race",
        caption:
          "Silent Witness Season 22 - Episode 8|Intense race against time.",
      },
      {
        title: "Gang standoff",
        vimeoId: "401496052",
        hash: "c3e25fe112",
        image: "d-gang-standoff",
        caption:
          "Silent Witness Season 22 - Episode 4|Gang standoff - Ramesh dies|Dark anxious drama",
      },
      {
        title: "Cheryl and Donna",
        vimeoId: "397066127",
        hash: "63a21b8d7b",
        image: "d-cheryl-donna",
        caption: "Silent Witness Season 23 - Episode 5|Cheryl and Donna|Tenderness",
      },
      {
        title: "1000 years of knowledge",
        vimeoId: "181780136",
        hash: "1cabf2d5eb",
        image: "d-1000-years",
        caption:
          "WolfBlood Season 4|CBBC/Wolfblood Productions|1000 Years of knowledge",
      },
      {
        title: "Hoarding nerve agent",
        vimeoId: "401414160",
        hash: "1569252fac",
        image: "d-nerve-agent",
        caption:
          "Silent Witness Season 23 - Episode 9|Hoarding nerve agent|Dark orchestra and hybrid textures",
      },
      {
        title: "Cheryl in danger",
        vimeoId: "397066420",
        hash: "880547eb62",
        image: "d-cheryl-danger",
        caption:
          "Silent Witness Season 23 - Episode 6|Cheryl in danger|Synth and guitar building tension",
      },
      {
        title: "Akito shrine",
        vimeoId: "326388871",
        hash: "076da6c799",
        image: "d-akito-shrine",
        caption:
          "Silent Witness Season 22 - Episode 5|Akito fears for her life.|Fear - Dark Japanese atmospherics.",
      },
      {
        title: "Ever been to Mali?",
        vimeoId: "400724500",
        hash: "0ea534058a",
        image: "d-mali",
        caption:
          "Silent Witness Season 21 - Episode 5|Ever been to Mali?|Haunting ethnic tension",
      },
      {
        title: "Jack remembers",
        vimeoId: "325420394",
        hash: "a17cd1b898",
        image: "d-jack-remembers",
        caption:
          "Silent Witness Season 22 - Episode 8|Jack remembers his mother’s death in bomb blast.|Emotive cello.",
      },
      {
        title: "Jason’s funeral",
        vimeoId: "397063544",
        hash: "b74c93b53c",
        image: "d-jasons-funeral",
        caption:
          "Silent Witness Season 23 - Episode 2|Jason’s Funeral|Emotional Strings",
      },
      {
        title: "Skeleton post-mortem",
        vimeoId: "397163371",
        hash: "4648658cbd",
        image: "d-skeleton",
        caption:
          "Silent Witness Season 23 - Episode 7|Nikki - skeleton post mortem|Bubbling underscore",
      },
      {
        title: "Jim Bell’s house",
        vimeoId: "397135545",
        hash: "f517edd6b2",
        image: "d-jim-bell",
        caption:
          "Silent Witness Season 23 - Episode 4|Investigating Jim Bell’s House",
      },
      {
        title: "Jana’s agonising dilemma",
        vimeoId: "181780128",
        hash: "b144eee69b",
        image: "d-jana",
        caption:
          "WolfBlood Season 4|CBBC/Wolfblood Productions|Jana’s agonising dilemma",
      },
      {
        title: "Robert opens up",
        vimeoId: "397062103",
        hash: "c3e7570ad8",
        image: "d-robert",
        caption:
          "Silent Witness Season 23 - Episode 3|Robert opens up about his son’s secret|Tense atmospheric underscore",
      },
    ],
  },
  {
    slug: "documentary",
    name: "Documentary",
    cover: "doc-ibex",
    sub: "Natural history and factual scores, including Wild France with Ray Mears.",
    videos: [
      {
        title: "Opening titles",
        vimeoId: "183866341",
        hash: "eade60534b",
        image: "doc-titles",
        caption: `${WF}|Opening titles`,
      },
      {
        title: "River",
        vimeoId: "183866367",
        hash: "605d4f4a4a",
        image: "doc-river",
        caption: `${WF}|River`,
      },
      {
        title: "Bearded vultures",
        vimeoId: "183866340",
        hash: "462a5ffcd0",
        image: "doc-vultures",
        caption: `${WF}|Bearded vultures`,
      },
      {
        title: "Alps",
        vimeoId: "183866349",
        hash: "7ff3db44cc",
        image: "doc-alps",
        caption: `${WF}|Alps`,
      },
      {
        title: "Dangerous seas",
        vimeoId: "183866496",
        hash: "5085388836",
        image: "doc-seas",
        caption: `${WF}|Dangerous seas`,
      },
      {
        title: "Standing stones",
        vimeoId: "183866376",
        hash: "314bf6aa51",
        image: "doc-stones",
        caption: `${WF}|Standing stones`,
      },
      {
        title: "Ibex fighting",
        vimeoId: "183866493",
        hash: "f34e76c9bf",
        image: "doc-ibex",
        caption: `${WF}|Ibex fighting`,
      },
      {
        title: "Camargue cowboys",
        vimeoId: "180797457",
        hash: "d93f8bbd0c",
        image: "doc-camargue",
        caption: `${WF}|Camargue cowboys`,
      },
      {
        title: "Cévennes ethereal",
        vimeoId: "183866490",
        hash: "0f76212b0c",
        image: "doc-cevennes",
        caption: `${WF}|Cévennes ethereal`,
      },
    ],
  },
  {
    slug: "commercials",
    name: "Commercials",
    sub: "Music for advertising.",
    videos: [
      {
        title: "Peroni “Made in Italy”",
        vimeoId: "246805390",
        hash: "7bdd42d271",
        image: "c-peroni",
        caption:
          "Peroni “Made in Italy”|Asahi Beer / HeyHuman|Co-production with Matthew James Kelly",
      },
      {
        title: "Nicorette QuickMist",
        vimeoId: "85958752",
        hash: "0854350683",
        image: "c-nicorette",
        caption:
          "Nicorette QuickMist|Sync Music / AMV BBDO|Rights holder: Red and Bear Music",
      },
      {
        title: "Surf “Bubble Man”",
        vimeoId: "44898051",
        hash: "fd14a7ea92",
        image: "c-surf",
        caption: "Surf “Bubble Man”|BBH London / Black Sheep Music",
      },
    ],
  },
  {
    slug: "other",
    name: "Other",
    sub: "Library music, trailers and channel branding.",
    videos: [
      {
        title: "Dramatic Journeys",
        vimeoId: "121726137",
        hash: "ef3b6e4bf3",
        image: "o-library",
        caption: "“Dramatic Journeys”|Specially composed for EMI Music",
      },
      {
        title: "EWTN News titles",
        vimeoId: "77433738",
        hash: "f54af28a5e",
        image: "o-ewtn",
        caption: "EWTN News Titles USA|Gregory Millar Branding",
      },
      {
        title: "Asian Cup titles",
        vimeoId: "17610864",
        hash: "ab7b68ec0f",
        image: "o-asian-cup",
        caption: "Asian Cup Titles|Turquoise Branding / Gregory Millar",
      },
      {
        title: "Imagination trailer",
        vimeoId: "44895719",
        hash: "6e15b18be9",
        image: "o-imagination",
        caption:
          "Imagination trailer|Tribeca Film Festival 2010|Bombay Sapphire / Gravity Road",
      },
    ],
  },
];

export function getCategory(slug: string) {
  return videoCategories.find((category) => category.slug === slug);
}

export function getCategoryCover(category: VideoCategory): VideoItem {
  if (category.cover) {
    const match = category.videos.find((video) => video.image === category.cover);
    if (match) return match;
  }
  return category.videos.find((video) => video.image) ?? category.videos[0];
}

export function captionLines(video: VideoItem) {
  return (video.caption || video.title).split("|");
}

export function vimeoPageUrl(video: VideoItem) {
  return `https://vimeo.com/${video.vimeoId}/${video.hash}`;
}

export function vimeoEmbedUrl(video: VideoItem) {
  return `https://player.vimeo.com/video/${video.vimeoId}?h=${video.hash}&autoplay=1&dnt=1`;
}

export function localThumbPath(image?: string) {
  return image ? `/images/${image}.jpg` : undefined;
}
