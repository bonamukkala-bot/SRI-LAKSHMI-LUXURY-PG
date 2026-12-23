import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

// Only visually matched originals are processed. Leave other menu images alone.
const originals = {
  "dosa": "Golden Dosa with Chutney and Sambar.png",
  "poori": "Golden Pooris with Aloo Curry.png",
  "uttapam": "Golden Onion Uttapam with Chutneys.png",
  "lemon-rice": "Glänzender Teller mit würzigem Zitronenreis.png",
  "idli": "South Indian Idli Breakfast Thali.png",
  "upma": "Steaming Cashew Upma on Steel Plate.png",
  "chapati": "Golden Chapatis on Steel Plate.png",
  "vegetable-curry": "Homestyle Mixed Vegetable Curry.png",
  "vegetable-pachadi": "Rustic South Indian Pachadi in Steel Bowl.png",
  "egg-rice": "Homestyle Egg Fried Rice on Steel Plate.png",
  "egg-curry": "Homemade Egg Curry with Coriander.png",
  "vegetable-curry-brinjal": "Rustic South Indian Brinjal Curry.png",
  "vegetable-curry-okra": "Spiced Crispy Okra Fry.png",
  "dum-biryani": "Hyderabadi Biryani with Raita.png",
  "rasam": "Bowl of South Indian Rasam.png",
  "steamed-rice": "Steaming Mound of Fluffy White Rice.png",
  "roti": "Golden Roti Stack on Steel Plate.png",
  "sambar-rice": "Ghee-Topped Sambar Rice Feast.png",
  "chicken-curry": "Spicy Chicken Curry with Rice.png",
};

await mkdir("scripts/out", { recursive: true });
for (const [id, file] of Object.entries(originals)) {
  const source = sharp("source-photos/food/" + file).autoOrient();
  const before = await source.clone().resize(800, 600, {
    fit: "contain", background: "#eee",
  }).png().toBuffer();

  // Estimate white balance only from bright, nearly neutral pixels.
  const sample = await source.clone().resize(160).removeAlpha().toColourspace("srgb").raw().toBuffer();
  const sums = [0, 0, 0];
  for (let i = 0; i < sample.length; i += 3) {
    const rgb = sample.subarray(i, i + 3);
    const low = Math.min(...rgb);
    if (low < 180 || Math.max(...rgb) - low > 12) continue;
    rgb.forEach((value, c) => { sums[c] += value; });
  }
  const mean = (sums[0] + sums[1] + sums[2]) / 3;
  const gains = sums.map(sum => 1.008 * Math.max(.99, Math.min(1.01, sum ? mean / sum : 1)));
  const resized = await source.removeAlpha().toColourspace("srgb")
    .resize(800, 600, { fit: "cover", position: sharp.strategy.attention })
    .linear(gains, [-0.5, -0.5, -0.5])
    .png().toBuffer();

  // Sharp strips metadata by default. Sharpen at final resolution.
  const output = sharp(resized).sharpen({ sigma: 0.55, m1: 0.3, m2: 0.6 });
  let quality = 82;
  let webp;
  do {
    webp = await output.clone().webp({ quality, effort: 5 }).toBuffer();
    if (webp.length <= 120000) break;
    quality -= 2;
    if (quality < 60) throw new Error("Review compression for " + id);
  } while (true);

  await writeFile("public/images/food/" + id + ".webp", webp);
  await sharp({ create: { width: 1608, height: 600, channels: 3, background: "white" } })
    .composite([{ input: before, left: 0, top: 0 }, { input: webp, left: 808, top: 0 }])
    .jpeg({ quality: 94 }).toFile("scripts/out/food-" + id + ".jpg");
  console.log(id, webp.length, "bytes, quality", quality);
}
