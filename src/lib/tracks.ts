export interface Track {
  id: string;
  title: string;
  album: string;
  src: string;
  externalUrl: string;
  platform: string;
}

export const RELEASE_INFO = {
  brand: "BeverlyLine",
  songTitle: "Why You So",
  spotifyUrl:
    "https://open.spotify.com/track/6z5XJEJQza1pDjCrO9l2e4?si=89e0739380d74310",
  youtubeVideoId: "EOCWDRiuQRg",
  youtubeUrl: "https://youtu.be/EOCWDRiuQRg?si=_ms3ZCRjeormS0fa",
  instagramUrl: "https://www.instagram.com/beverlyline/",
  coverImage: "/images/why-you-so-cover.jpg",
  founded: "since 2019",
  genre: "shoegaze / alt-rock",
  location: "Los Angeles, CA",
  concertDate: "Dec 18",
  ticketsUrl: "#tickets",
};

export const TRACKS: Track[] = [
  {
    id: "why-you-so",
    title: "Why You So",
    album: "Single",
    src: "/audio/preview-1.wav",
    externalUrl:
      "https://open.spotify.com/track/6z5XJEJQza1pDjCrO9l2e4?si=89e0739380d74310",
    platform: "Spotify",
  },
  {
    id: "wasting-time",
    title: "Wasting Time",
    album: "Single",
    src: "/audio/preview-2.wav",
    externalUrl: "https://youtu.be/EOCWDRiuQRg?si=_ms3ZCRjeormS0fa",
    platform: "YouTube",
  },
];

export interface MerchItem {
  id: string;
  name: string;
  image: string;
  objectPosition: string;
}

export const MERCH_DROP = {
  headline: "GRAB YOUR OWN!",
  title: '"BOX LOGO" official merchandise',
  availability: "available at live shows only for Rp180.000",
};

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: "boxlogo-duo",
    name: '"BOX LOGO" Black & White Tees',
    image: "/images/merch-boxlogo-1.jpg",
    objectPosition: "50% 45%",
  },
  {
    id: "boxlogo-black",
    name: '"BOX LOGO" Black Tee',
    image: "/images/merch-boxlogo-2.jpg",
    objectPosition: "50% 28%",
  },
  {
    id: "boxlogo-white",
    name: '"BOX LOGO" White Tee',
    image: "/images/merch-boxlogo-3.jpg",
    objectPosition: "50% 26%",
  },
];
