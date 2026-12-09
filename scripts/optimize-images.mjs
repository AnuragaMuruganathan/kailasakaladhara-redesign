// Resizes and compresses the original site assets (kept in _raw/, never deployed)
// into public/img as WebP. Large photos get an 800w and a 1600w variant for srcset.
// Run: npm run images
import sharp from "sharp";
import { mkdir, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const RAW = "_raw";
const OUT = "public/img";
const Q = 74;

// [raw file, output base name, widths ([] = keep native width)]
const MAP = [
  // brand
  ["kkd-new-logo-scaled.webp", "logo", [160, 320]],
  // hero cut-outs (transparent)
  ["kailasa-kaladhara-classical-dance-music-academy-bangalore.webp", "hero-dancers", []],
  ["kailasa-kaladhara-classical-performing-arts-legacy.webp", "guru-legacy", []],
  // guru & founder
  // crop away the frame and transparent corner baked into the original
  ["guru-dr-k-jayalakshmi-jithendra-bhagavat-founder-kailasa-kaladhara.webp", "guru-portrait", [], { left: 18, top: 14, width: 526, height: 375 }],
  ["dr-k-jayalakshmi-jithendra-bharatanatyam-performance.webp", "guru-performance", []],
  ["kailasa-kaladhara-dance-workshops-ranga-vedarchane.webp", "ranga-vedarchane", [700, 1100]],
  ["kailasa-kaladhara-classical-dance-performers-showcase.webp", "award-ceremony", []],
  // stage productions (1599w)
  ...[2264, 2265, 2267, 2268, 2269, 2270, 2271, 2273, 2274, 2275, 2276, 2277, 2280, 2281, 2282].map(
    (n) => [`kailasa-kaladhara-home-page-${n}.webp`, `stage-${n}`, [800, 1600]]
  ),
  ["kailasa-kaladhara-home-page-805.webp", "temple-trio", []],
  ["kuchipudi-dance-festival-annual-celebration.webp", "kuchipudi-festival", [800, 1280]],
  // courses
  ["bharatanatyam-dance-course-training-bangalore.webp", "course-bharatanatyam", []],
  ["kathak-classical-dance-classes-bangalore.webp", "course-kathak", []],
  ["kuchipudi-classical-dance-course-bangalore.webp", "course-kuchipudi", []],
  ["carnatic-hindustani-classical-vocal-music-courses.webp", "course-carnatic", []],
  ["classical-instrumental-music-flute-violin-veena.webp", "course-instrumental", []],
  ["classical-dance-music-yoga-academy-overview.webp", "course-overview", []],
  ["international-yoga-day-festival-performance-bangalore.webp", "course-yoga", []],
  ["kathak-chakkar-spins-and-classical-ghungroo-performance.webp", "temple-kathak", []],
  // course icons (original line art)
  ["kailasa-kaladhara-bharatanatyam-dance-classes-bangalore.webp", "icon-bharatanatyam", []],
  ["Kathak.webp", "icon-kathak", []],
  ["Kathak-Icon.webp", "icon-kuchipudi", []],
  ["Contemporary-1-1.webp", "icon-contemporary", []],
  ["kailasa-kaladhara-carnatic-vocal-music-classes-bangalore.webp", "icon-carnatic", []],
  ["kailasa-kaladhara-arts-crafts-classes-bangalore.webp", "icon-arts", []],
  ["kailasa-kaladhara-martial-arts-bangalore.webp", "icon-martial", [134]],
  ["kailasa-kaladhara-yoga-classes-bangalore.webp", "icon-yoga", []],
  // temple & gallery
  ["VCDR7014.webp", "temple-1", []],
  ["VCDR7266.webp", "temple-2", []],
  ["VCDR7352.webp", "temple-3", []],
  ["bharatanatyam-arangetram-classical-dance-performance.webp", "g-arangetram", []],
  ["classical-dance-stage-expression-abhinaya-performance.webp", "g-abhinaya", []],
  ["bharatanatyam-mudras-and-footwork-demonstration.webp", "g-mudras", []],
  ["kailasa-kaladhara-gallery-page-691.webp", "g-pillars", []],
  ["classical-dance-awards-felicitation-ceremony-bangalore.webp", "g-felicitation", []],
  ["classical-dance-students-stage-presentation-bangalore.webp", "g-students", []],
  ["kailasa-kaladhara-annual-cultural-fest-group-dance.webp", "g-cultural-fest", []],
  ["traditional-bharatanatyam-costume-jewelry-dance-recital.webp", "g-costume", []],
  ["indian-classical-dance-group-choreography-bangalore.webp", "g-group", []],
  ["kuchipudi-classical-dance-recital-bangalore.webp", "g-kuchipudi", []],
  ["ranga-vedarchane-classical-dance-festival-recital.webp", "g-ranga", []],
  ["carnatic-music-accompaniment-classical-dance-utsav.webp", "g-utsav", []],
  ...["", "-1", "-2", "-3", "-4", "-5", "-6", "-7", "-8", "-9", "-10", "-11", "-12", "-13", "-14", "-15", "-16", "-17"].map(
    (s, i) => [`WhatsApp-Image-2024-04-27-at-16.30${s}.webp`, `hejje-${i + 1}`, []]
  ).filter(([, name]) => name !== "hejje-9" && name !== "hejje-11"),
  // branches
  ["kailasa-kaladhara-branch-jayanagar-east-end-bangalore.webp", "branch-jayanagar", []],
  ["kailasa-kaladhara-branch-haralur-road-bangalore.webp", "branch-haralur", []],
  ["kailasa-kaladhara-branch-btm-layout-bangalore.webp", "branch-btm", []],
  ["kailasa-kaladhara-branch-hongasandra-bangalore.webp", "branch-hongasandra", []],
  ["kailasa-kaladhara-branch-chandapura-surya-nagar-bangalore.webp", "branch-chandapura", []],
  // studio
  ["spacious-dance-rehearsal-studio-space-bangalore.webp", "studio-stage", [], { left: 16, top: 16, width: 537, height: 416 }],
  // stills from the original studio walkthrough video
  ["frame-17.jpg", "studio-pillar", []],
  ["frame-33.jpg", "studio-mural", []],
  ["dance-studio-room-rehearsal-space-haralur.webp", "studio-room", []],
  ["wooden-floor-dance-studio-with-mirrors-bangalore.webp", "studio-floor", []],
  ["frame-1.jpg", "studio-wide", []],
  ["studio-poster.jpg", "studio-poster", []],
  // blog (full-size originals, title text baked in -> always shown whole)
  ...[11, 12, 13, 14, 15].map((n) => [`big_gold_hero_blog${n}_orig_style.webp`, `blog-${n}`, [560, 1100]]),
  ...[16, 17, 18, 19, 20, 21, 25].map((n) => [`big_gold_hero_blog${n}-1.webp`, `blog-${n}`, [560, 1100]]),
  ["big_gold_hero_blog22_kids_karate.webp", "blog-22", [560, 1100]],
  ["big_gold_hero_blog23_sprung_studio.webp", "blog-23", [560, 1100]],
  ["big_gold_hero_blog24_indian_sangeet.webp", "blog-24", [560, 1100]],
  // text-free crops of two blog images, used as course photos
  ["big_gold_hero_blog13_orig_style.webp", "course-martial", [], { left: 690, top: 123, width: 800, height: 588 }],
  ["big_gold_hero_blog20-1.webp", "course-arts", [], { left: 380, top: 69, width: 776, height: 571 }],
];

await mkdir(OUT, { recursive: true });
const manifest = {};
let before = 0;
let after = 0;
const written = new Set();

for (const [raw, name, widths, crop] of MAP) {
  const src = path.join(RAW, raw);
  before += (await stat(src)).size;
  const base = () => (crop ? sharp(src).extract(crop) : sharp(src));
  const meta = crop ? { width: crop.width, height: crop.height } : await sharp(src).metadata();
  // keep requested widths below the native width; cap the rest at the native width
  const list = widths.length ? widths.filter((w) => w < meta.width) : [meta.width];
  if (!widths.length || widths.some((w) => w >= meta.width)) {
    if (!list.includes(meta.width)) list.push(meta.width);
  }
  const entry = { w: meta.width, h: meta.height, src: "", srcSet: [] };
  for (const w of list) {
    const file = list.length > 1 ? `${name}-${w}.webp` : `${name}.webp`;
    const out = path.join(OUT, file);
    const info = await base()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: Q, effort: 6, alphaQuality: 90 })
      .toFile(out);
    after += info.size;
    written.add(file);
    entry.srcSet.push(`/img/${file} ${w}w`);
    entry.src = `/img/${file}`; // largest last
    entry.w = info.width;
    entry.h = info.height;
  }
  manifest[name] = entry;
}

// favicon / app icon from the original logo
await sharp(path.join(RAW, "kkd-new-logo-scaled.webp")).resize(256).png({ quality: 80 }).toFile("app/icon.png");
await sharp(path.join(RAW, "kkd-new-logo-scaled.webp")).resize(180).png({ quality: 80 }).toFile("app/apple-icon.png");

await writeFile("lib/images.json", JSON.stringify(manifest, null, 1));
// drop outputs no longer in the map, so nothing unused is deployed
for (const f of await readdir(OUT)) if (!written.has(f)) await unlink(path.join(OUT, f));
const files = await readdir(OUT);
console.log(`${MAP.length} sources -> ${files.length} files`);
console.log(`originals ${(before / 1024 / 1024).toFixed(2)} MB -> public/img ${(after / 1024 / 1024).toFixed(2)} MB`);
