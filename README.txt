AniStream fixed website files

Files:
- index.html: updated website page.
- movies.js: local anime catalog required by index.html.

Keep index.html and movies.js in the same folder when deploying.

Poster images:
The local catalog currently has blank image URLs. index.html now requests poster artwork from the public Jikan API, caches successful poster URLs in the browser, and displays a title-card fallback if the API is unavailable. The first visit requires an internet connection for posters.

Playback:
The Watch button opens a YouTube trailer-search embed. It does not provide licensed full-episode streaming. Add authorized video sources/provider integration for full playback.

Deploy:
Upload both files to the same GitHub repository/folder and deploy that folder with your static hosting provider.
