#!/usr/bin/env bash
# Encodes the process film for the web.
#   in : assets-src/film.mp4
#   out: public/video/film.mp4 (1080p H.264 + AAC 128k, <= 24 MB) and src/assets/photos/film-poster-frame.jpg
# Usage: [FILM_IN=path/to/source] scripts/encode-film.sh [poster-time, default 00:00:05]
set -euo pipefail
cd "$(dirname "$0")/.."

IN="${FILM_IN:-assets-src/film.mp4}"
OUT="public/video/film.mp4"
POSTER="src/assets/photos/film-poster-frame.jpg"
POSTER_AT="${1:-00:00:05}"
LIMIT_MB=24
AUDIO_K=128

[[ -f "$IN" ]] || { echo "Missing $IN"; exit 1; }
mkdir -p "$(dirname "$OUT")"

DUR=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$IN")
# Target video bitrate so the file stays under the limit (5% headroom for the container).
VK=$(python3 -c "d=float('$DUR'); print(max(800, int(($LIMIT_MB*8*1024*0.95)/d - $AUDIO_K)))")
echo "Duration ${DUR}s -> video ${VK}k + audio ${AUDIO_K}k"

COMMON=(-vf "scale=-2:'min(1080,ih)':flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -profile:v high -b:v "${VK}k" -maxrate "$((VK*2))k" -bufsize "$((VK*4))k")
ffmpeg -y -i "$IN" "${COMMON[@]}" -pass 1 -an -f mp4 /dev/null
ffmpeg -y -i "$IN" "${COMMON[@]}" -pass 2 -c:a aac -b:a "${AUDIO_K}k" -movflags +faststart "$OUT"
rm -f ffmpeg2pass-0.log ffmpeg2pass-0.log.mbtree

ffmpeg -y -ss "$POSTER_AT" -i "$IN" -frames:v 1 -vf "scale=-2:'min(1080,ih)'" -q:v 2 "$POSTER"

SIZE=$(du -m "$OUT" | cut -f1)
echo "Done: $OUT (${SIZE} MB), poster: $POSTER"
(( SIZE <= LIMIT_MB )) || echo "WARNING: over ${LIMIT_MB} MB, lower LIMIT_MB and re-run"
echo "Next: set film.src = '/video/film.mp4' in src/content/site.ts"
