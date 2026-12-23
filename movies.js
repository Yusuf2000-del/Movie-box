/* ============================================================
   movies.js — the video library.
   Key   = mal_id (MyAnimeList id) — the number in the detail URL.
   Value = direct video URL (.mp4 or .m3u8) from your CDN.

   The URLs below are public sample clips so the player works
   immediately. Replace them with your own hosted files.
   ============================================================ */
/*window.VIDEO_MAP = {
  1:     'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',   // Cowboy Bebop
  20:    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',  // Naruto
  16498: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',      // Attack on Titan
  1535:  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', // Death Note
  5114:  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',// Fullmetal Alchemist: Brotherhood
  11061: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',           // Hunter x Hunter
  21:    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',      // One Piece
  11757: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',      // Sword Art Online
  31964: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',    // My Hero Academia
  38000: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',   // Demon Slayer
};
*/
// movies.js — global movie collection
// Loaded via <script src="movies.js"></script> BEFORE the app script.
// Exposed on window.MOVIES so any later script can read it.

window.MOVIES = [
  {
    id: 1,
    title: "Neon Horizon",
    year: 2024,
    genre: "scifi",
    rating: 8.7,
    duration: "2h 14m",
    desc: "A rogue pilot discovers a signal from a dead star that could rewrite humanity's future — or end it.",
    poster: "https://picsum.photos/seed/neonhorizon/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    trending: true
  },
  {
    id: 2,
    title: "Crimson Protocol",
    year: 2023,
    genre: "action",
    rating: 7.9,
    duration: "1h 58m",
    desc: "An ex-operative is pulled back into the field when a black-site vault is breached from the inside.",
    poster: "https://picsum.photos/seed/crimsonprotocol/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    trending: true
  },
  {
    id: 3,
    title: "The Quiet Archive",
    year: 2025,
    genre: "drama",
    rating: 9.1,
    duration: "2h 02m",
    desc: "A librarian uncovers a collection of letters that reveals a decades-old disappearance.",
    poster: "https://picsum.photos/seed/quietarchive/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    trending: true
  },
  {
    id: 4,
    title: "Orbital Decay",
    year: 2024,
    genre: "scifi",
    rating: 8.3,
    duration: "2h 21m",
    desc: "Six astronauts trapped on a failing station must decide who gets the last escape pod.",
    poster: "https://picsum.photos/seed/orbitaldecay/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    trending: true
  },
  {
    id: 5,
    title: "Iron Meridian",
    year: 2022,
    genre: "action",
    rating: 7.4,
    duration: "1h 47m",
    desc: "A desert courier carrying stolen schematics is hunted across three borders in one night.",
    poster: "https://picsum.photos/seed/ironmeridian/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    trending: true
  },
  {
    id: 6,
    title: "Paper Lanterns",
    year: 2023,
    genre: "drama",
    rating: 8.8,
    duration: "1h 52m",
    desc: "Two estranged siblings return to their childhood home to settle their father's estate.",
    poster: "https://picsum.photos/seed/paperlanterns/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    trending: false
  },
  {
    id: 7,
    title: "Signal Lost",
    year: 2025,
    genre: "scifi",
    rating: 8.0,
    duration: "1h 44m",
    desc: "A deep-space relay technician intercepts a transmission from a ship that vanished 40 years ago.",
    poster: "https://picsum.photos/seed/signallost/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    trending: true
  },
  {
    id: 8,
    title: "Last Light Over Kestrel",
    year: 2024,
    genre: "action",
    rating: 8.5,
    duration: "2h 09m",
    desc: "A disgraced commander leads a ragtag squadron in a final stand against an invading fleet.",
    poster: "https://picsum.photos/seed/lastlight/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    trending: true
  },
  {
    id: 9,
    title: "Glasshouse Winter",
    year: 2022,
    genre: "drama",
    rating: 7.7,
    duration: "1h 39m",
    desc: "A botanist isolates herself in a glass conservatory while the city outside slowly empties.",
    poster: "https://picsum.photos/seed/glasshousewinter/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    trending: false
  },
  {
    id: 10,
    title: "Zero Hour Protocol",
    year: 2025,
    genre: "action",
    rating: 8.2,
    duration: "2h 18m",
    desc: "A counter-terrorism unit races to defuse a coordinated grid attack before sunrise.",
    poster: "https://picsum.photos/seed/zerohour/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    trending: true
  },
  {
    id: 11,
    title: "The Cartographer's Debt",
    year: 2023,
    genre: "drama",
    rating: 8.4,
    duration: "1h 56m",
    desc: "A mapmaker in the 1920s is hired to chart a valley that doesn't appear on any official survey.",
    poster: "https://picsum.photos/seed/cartographer/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    trending: false
  },
  {
    id: 12,
    title: "Echoes of Tython",
    year: 2024,
    genre: "scifi",
    rating: 8.9,
    duration: "2h 27m",
    desc: "An AI archaeologist reconstructs a lost civilization from fragments of corrupted memory.",
    poster: "https://picsum.photos/seed/echoestython/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    trending: true
  },
  // ---- ROMANCE ----
  {
    id: 13,
    title: "Letters in the Rain",
    year: 2024,
    genre: "romance",
    rating: 8.1,
    duration: "1h 48m",
    desc: "Two strangers keep meeting at the same bus stop every rainy evening — and never exchange names.",
    poster: "https://picsum.photos/seed/lettersrain/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    trending: true
  },
  {
    id: 14,
    title: "The Long Way Home",
    year: 2023,
    genre: "romance",
    rating: 7.8,
    duration: "1h 55m",
    desc: "A road trip across three countries forces an ex-couple to confront what actually went wrong.",
    poster: "https://picsum.photos/seed/longwayhome/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    trending: false
  },
  {
    id: 15,
    title: "A Season of Small Things",
    year: 2025,
    genre: "romance",
    rating: 8.6,
    duration: "1h 42m",
    desc: "A florist and a baker share a wall for a year before either admits why they keep knocking.",
    poster: "https://picsum.photos/seed/smallthings/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    trending: true
  },
  {
    id: 16,
    title: "Midnight Frequency",
    year: 2024,
    genre: "romance",
    rating: 7.6,
    duration: "1h 51m",
    desc: "A late-night radio host falls for a caller who only ever requests the same one song.",
    poster: "https://picsum.photos/seed/midnightfreq/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    trending: false
  },
  // ---- MORE ACTION / SCIFI / DRAMA ----
  {
    id: 17,
    title: "Ashfall Directive",
    year: 2025,
    genre: "action",
    rating: 8.4,
    duration: "2h 12m",
    desc: "When a volcanic chain erupts across the Pacific, a rescue pilot has 18 hours to evacuate a hidden research base.",
    poster: "https://picsum.photos/seed/ashfall/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    trending: true
  },
  {
    id: 18,
    title: "The Hollow Fleet",
    year: 2024,
    genre: "scifi",
    rating: 8.8,
    duration: "2h 30m",
    desc: "A derelict armada drifts into orbit — empty, intact, and broadcasting a countdown.",
    poster: "https://picsum.photos/seed/hollowfleet/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    trending: true
  },
  {
    id: 19,
    title: "Nine Days in Autumn",
    year: 2023,
    genre: "drama",
    rating: 8.9,
    duration: "2h 07m",
    desc: "A small town reels when a time capsule opened after 50 years contains one item nobody expected.",
    poster: "https://picsum.photos/seed/ninedays/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    trending: false
  },
  {
    id: 20,
    title: "Blackwater Run",
    year: 2022,
    genre: "action",
    rating: 7.5,
    duration: "1h 53m",
    desc: "A smuggler's last job goes sideways when the cargo turns out to be a witness who saw too much.",
    poster: "https://picsum.photos/seed/blackwater/400/600",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    trending: false
  }
];
