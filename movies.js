/* ============================================================
   movies.js — the video library.
   Key   = mal_id (MyAnimeList id) — the number in the detail URL.
   Value = direct video URL (.mp4 or .m3u8) from your CDN.

   The URLs below are public sample clips so the player works
   immediately. Replace them with your own hosted files.
   ============================================================ */
window.VIDEO_MAP = {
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
