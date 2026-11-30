/**
 * Build Capacitor icon and splash masters from banner.jpg.
 * Brand colors match the course: night #0e1b2c, lagoon #ecf5f2, shell #c96f4a.
 * Run via `npm run assets` (also calls @capacitor/assets for every density).
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const bannerPath = path.join(root, "banner.jpg");
const NIGHT = { r: 14, g: 27, b: 44 };

function hex([r, g, b]) {
  return "#" + [r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("");
}

async function averageRegion(left, top, width, height) {
  const { data } = await sharp(bannerPath)
    .extract({ left, top, width, height })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let r = 0, g = 0, b = 0;
  const n = data.length / 3;
  for (let i = 0; i < data.length; i += 3) {
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
  }
  return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
}

function scoreSky([r, g, b]) {
  const light = (r + g + b) / 3;
  return b - r + light / 10;
}

async function main() {
  const meta = await sharp(bannerPath).metadata();
  if (!meta.width || !meta.height) throw new Error("banner.jpg has no dimensions");

  const samples = [
    [20, 16, 70, 36],
    [980, 16, 80, 36],
    [1040, 80, 80, 40],
  ];
  let sky = [135, 206, 235];
  let best = -Infinity;
  for (const [left, top, width, height] of samples) {
    if (left + width > meta.width || top + height > meta.height) continue;
    const rgb = await averageRegion(left, top, width, height);
    const score = scoreSky(rgb);
    if (score > best) {
      best = score;
      sky = rgb;
    }
  }
  const skyHex = hex(sky).toUpperCase();

  await mkdir(path.join(root, "assets"), { recursive: true });
  await mkdir(path.join(root, "icons"), { recursive: true });

  const icon = await sharp(bannerPath)
    .resize(1024, 1024, { fit: "cover", position: "centre" })
    .png()
    .toBuffer();
  await sharp(icon).toFile(path.join(root, "assets", "icon-only.png"));
  await sharp(icon).toFile(path.join(root, "assets", "icon-foreground.png"));

  await sharp({
    create: { width: 1024, height: 1024, channels: 3, background: NIGHT },
  })
    .png()
    .toFile(path.join(root, "assets", "icon-background.png"));

  async function splash(background, dest) {
    const art = await sharp(bannerPath).resize(2300, 1534, { fit: "inside" }).png().toBuffer();
    await sharp({
      create: { width: 2732, height: 2732, channels: 3, background },
    })
      .composite([{ input: art, gravity: "centre" }])
      .png()
      .toFile(dest);
  }
  await splash(sky, path.join(root, "assets", "splash.png"));
  await splash(NIGHT, path.join(root, "assets", "splash-dark.png"));

  await sharp(icon).resize(192, 192).png().toFile(path.join(root, "icons", "icon-192.png"));
  await sharp(icon).resize(512, 512).png().toFile(path.join(root, "icons", "icon-512.png"));

  const maskArt = await sharp(bannerPath)
    .resize(340, 340, { fit: "cover", position: "centre" })
    .png()
    .toBuffer();
  await sharp({
    create: { width: 512, height: 512, channels: 3, background: sky },
  })
    .composite([{ input: maskArt, gravity: "centre" }])
    .png()
    .toFile(path.join(root, "icons", "icon-maskable-512.png"));

  const configPath = path.join(root, "capacitor.config.json");
  const config = JSON.parse(await readFile(configPath, "utf8"));
  config.plugins = config.plugins || {};
  config.plugins.SplashScreen = config.plugins.SplashScreen || {};
  config.plugins.SplashScreen.backgroundColor = skyHex;
  await writeFile(configPath, JSON.stringify(config, null, 2) + "\n");

  console.log(`Brand assets written. Splash sky ${skyHex}, icon background #0E1B2C.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
