export interface Song {
  year: number;
  title: string;
  artist: string;
  album?: string;
  cover: string;
  distance: string; // e.g. "10 Light Years"
  audioUrl: string;
  startTime?: number; // Start playback from this time (in seconds)
}

export const SONGS_DATA: Song[] = [
  {
    year: 2026,
    title: "Die With A Smile",
    artist: "Lady Gaga / Bruno Mars",
    album: "Die With A Smile",
    cover: "https://i.postimg.cc/PrPpR6Sk/20260327-095538.jpg",
    distance: "0 Light Years (Earth)",
    audioUrl: "https://audio.fukit.cn/autoupload/fr/HRuLZ9p5VAI5yUBd9SAYDx_rO3iXCywS8TWF6EDn2ziyl5f0KlZfm6UsKj-HyTuv/20260327/58ZP/Die_With_A_Smile-Lady_Gaga.Bruno_Mars%232CPp63.mp3",
    startTime: 58
  },
  {
    year: 2020,
    title: "Ordinary",
    artist: "Elina Sade",
    cover: "https://i.postimg.cc/0NbwJPBn/20260327-111353.jpg",
    distance: "6 Light Years",
    audioUrl: "https://audio.fukit.cn/autoupload/fr/HRuLZ9p5VAI5yUBd9SAYDx_rO3iXCywS8TWF6EDn2ziyl5f0KlZfm6UsKj-HyTuv/20260327/b5Az/Ordinary-Alex_Warren%232G8b39.mp3",
    startTime: 45
  },
  {
    year: 2015,
    title: "A Bar Song",
    artist: "Tipsy",
    cover: "https://i.postimg.cc/2ycq5txf/20260327-112410.jpg",
    distance: "11 Light Years",
    audioUrl: "https://audio.fukit.cn/autoupload/fr/HRuLZ9p5VAI5yUBd9SAYDx_rO3iXCywS8TWF6EDn2ziyl5f0KlZfm6UsKj-HyTuv/20260327/j5NP/A_Bar_Song_.Tipsy.-Shaboozey%232zL3xY.mp3",
    startTime: 45
  },
  {
    year: 2010,
    title: "What I Want",
    artist: "HUNTR/X&EJAE&AUDREY",
    album: "Daughtry",
    cover: "https://i.postimg.cc/KjDzW8z5/20260327-113708.jpg",
    distance: "16 Light Years",
    audioUrl: "https://audio.fukit.cn/autoupload/fr/HRuLZ9p5VAI5yUBd9SAYDx_rO3iXCywS8TWF6EDn2ziyl5f0KlZfm6UsKj-HyTuv/20260327/VhaR/M5000031VrcM29OGU2.mp3",
    startTime: 45
  },
  {
    year: 2000,
    title: "葡萄成熟时",
    artist: "陈奕迅",
    album: "U87",
    cover: "https://i.postimg.cc/QN10tGw5/images.jpg",
    distance: "26 Light Years",
    audioUrl: "https://img.51shazhu.com/autoupload/BIn7jfH4hurD72DOAKLrtJmesdO83n0jJRcmVXjsIsc/20260327/lAnX/%E8%91%A1%E8%90%84%E6%88%90%E7%86%9F%E6%97%B6-%E9%99%88%E5%A5%95%E8%BF%85%238QYe.mp3",
    startTime: 45
  },
  {
    year: 1991,
    title: "if",
    artist: "Bread",
    album: "MANNA",
    cover: "https://i.postimg.cc/63wTfZ67/If-(Bread-song).jpg",
    distance: "35 Light Years",
    audioUrl: "https://img.51shazhu.com/autoupload/BIn7jfH4hurD72DOAKLrtJmesdO83n0jJRcmVXjsIsc/20260327/vMjb/If-Bread%239llD.mp3",
    startTime: 45
  },
  {
    year: 1983,
    title: "Billie Jean",
    artist: "Michael Jackson",
    cover: "https://picsum.photos/seed/1983/400/400",
    distance: "43 Light Years",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    startTime: 15
  },
  {
    year: 1977,
    title: "Stayin' Alive",
    artist: "Bee Gees",
    cover: "https://picsum.photos/seed/1977/400/400",
    distance: "49 Light Years",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    startTime: 15
  },
  {
    year: 1969,
    title: "Space Oddity",
    artist: "David Bowie",
    cover: "https://picsum.photos/seed/1969/400/400",
    distance: "57 Light Years",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    startTime: 15
  },
  {
    year: 1958,
    title: "Johnny B. Goode",
    artist: "Chuck Berry",
    cover: "https://picsum.photos/seed/1958/400/400",
    distance: "68 Light Years",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    startTime: 15
  },
  {
    year: 1942,
    title: "White Christmas",
    artist: "Bing Crosby",
    cover: "https://picsum.photos/seed/1942/400/400",
    distance: "84 Light Years",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    startTime: 15
  },
  {
    year: 1939,
    title: "Over the Rainbow",
    artist: "Judy Garland",
    cover: "https://picsum.photos/seed/1939/400/400",
    distance: "87 Light Years",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    startTime: 15
  }
];
