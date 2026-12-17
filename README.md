# Ricks-clips - render guide

| Video | folder | audio mix | length |
|---|---|---|---|
| Vesna Vulovic (Hindi) | 03_devotional | out/audio_mix.wav | 75.1 s |
| London Beer Flood | 04_beerflood | out/audio_mix_b4.wav | 26.1 s |
| Great Smog of London | 05_smog | out/audio_mix_b5.wav | 26.3 s |
| Barry Marshall and the ulcer bacterium | 06_marshall | out/audio_mix_b6.wav | 27.2 s |

Each video runs exactly as long as its voiceover.

## On GitHub (no commands): Actions -> render -> Run workflow -> enter folder + audio -> download the "video" artifact.
## On your own machine / rented server (Node 18+ and ffmpeg installed):
    npm install
    ./render_video.sh 06_marshall out/audio_mix_b6.wav
    # result: out/06_marshall.mp4
## Plain commands (Windows cmd):
    set VIDEO=06_marshall
    npx remotion render src/index.ts Video out/silent.mp4 --concurrency=4 --gl=swangle --timeout=300000
    ffmpeg -i out/silent.mp4 -i out/audio_mix_b6.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest out/06_marshall.mp4
