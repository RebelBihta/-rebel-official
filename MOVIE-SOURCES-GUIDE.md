# REBEL Movies — Authorized playback sources

The Movies page reads `movie-sources.json` and supports direct MP4 and HLS (.m3u8) streams.

## Add a source

Use the movie's TMDB ID as the key. Example only:

```json
{
  "version": 1,
  "movies": {
    "1726": [
      {
        "label": "Official HD",
        "type": "mp4",
        "url": "https://your-authorized-host.example/video.mp4",
        "subtitles": [
          {
            "label": "English",
            "lang": "en",
            "url": "https://your-authorized-host.example/subtitles/en.vtt"
          }
        ]
      },
      {
        "label": "Official HLS",
        "type": "hls",
        "url": "https://your-authorized-host.example/master.m3u8",
        "subtitles": []
      }
    ]
  }
}
```

Replace every example URL with a real URL you own or are explicitly authorized to stream. Do not paste a Bingr/MovieBox title page URL here; the player needs a direct media stream URL. HLS quality variants are supplied by the HLS manifest/player.

If a title has no configured source, REBEL shows a clear message and keeps the external provider link available. Watch progress is stored locally in that browser/device.
