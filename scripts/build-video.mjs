// Builds the background videos and their still frames: `npm run video` (needs ffmpeg on the PATH).
//
// Sources in image-sources/video/ are never modified. Each clip plays forwards and then backwards: a loop
// with no jump and no double image. Sound is dropped.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import sharp from "sharp";

const OUT = "public/assets/videos";
const ffmpeg = (...args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });

// `npm run video` builds every clip; `npm run video -- about` only the ones whose name starts so.
const clips = [
  {
    source: "image-sources/video/hero-source.mp4",
    variants: [
      { name: "hero-background", shape: "format=yuv420p", crf: 27 },
      // Phones get a narrower cut around the action: sharper where it is seen, and a smaller file.
      { name: "hero-background-mobile", shape: "crop=810:1080:740:0,scale=720:960,format=yuv420p", crf: 28 },
    ],
  },
  {
    // About page: a laboratory technician in protective clothing. It sits under a dark wash, so it can be small.
    source: "image-sources/video/about-source.mp4",
    variants: [
      { name: "about-background", shape: "scale=1600:900,format=yuv420p", crf: 31 },
      // Phones show only this still, so no phone video is made.
      { name: "about-background-mobile", shape: "crop=1620:2160:1980:0,scale=720:960,format=yuv420p", crf: 30, stillOnly: true },
    ],
  },
];

mkdirSync(OUT, { recursive: true });
for (const { source, variants } of clips) {
  const wanted = variants.filter((v) => v.name.startsWith(process.argv[2] ?? ""));
  if (!wanted.length) continue;
  const frames = Number(
    execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=nb_frames", "-of", "csv=p=0", source]),
  );
  // Forwards then backwards; the reversed half leaves out both end frames, so neither is shown twice at the turn.
  const loop =
    `[0:v]split[a][b];[b]reverse,trim=start_frame=1:end_frame=${frames - 1},setpts=PTS-STARTPTS[r];` +
    `[a][r]concat=n=2:v=1`;

  for (const { name, shape, crf, stillOnly } of wanted) {
    const file = `${OUT}/${name}.mp4`;
    const frame = `${OUT}/${name}-frame.png`;
    if (stillOnly) ffmpeg("-i", source, "-vf", shape, "-frames:v", "1", frame);
    else {
      // shrink before reversing, so the reversed half does not hold full-size frames in memory
      const input = loop.replace("[0:v]split", `[0:v]${shape},split`);
      ffmpeg("-i", source, "-filter_complex", `${input}[v]`, "-map", "[v]", "-an",
        "-c:v", "libx264", "-preset", "slow", "-crf", String(crf), "-profile:v", "high", "-movflags", "+faststart", file);
      // The still shown before playback, and instead of it when motion is off: the first frame of the loop.
      ffmpeg("-i", file, "-frames:v", "1", frame);
    }
    await sharp(frame).avif({ quality: 52 }).toFile(`${OUT}/${name}.avif`);
    await sharp(frame).webp({ quality: 78 }).toFile(`${OUT}/${name}.webp`);
    rmSync(frame);
  }
}
console.log(`Built video and stills in ${OUT}/`);
