// Builds the web images in /public from the original Figma exports in /assets-src.
//   npm run images
import sharp from "sharp";

const src = (n) => `assets-src/${n}.png`;

// Hero layers. Transparent cut-outs keep a clean alpha edge.
const layers = ["sky", "community", "grove", "krishna", "parrots", "tree-left", "tree-right", "lotus"];
// Section pictures, plus a smaller size for phones.
const pictures = ["govindvan", "shyamavan", "radhavan", "map", "meditation", "goushala", "pool", "golf", "gym", "centre", "night", "krishna-arch"];

await Promise.all([
  ...layers.map((n) => sharp(src(n)).webp({ quality: 84, alphaQuality: 95 }).toFile(`public/art/${n}.webp`)),
  ...pictures.map((n) => sharp(src(n)).webp({ quality: 82 }).toFile(`public/img/${n}.webp`)),
  ...pictures.map((n) => sharp(src(n)).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/img/${n}-800.webp`)),
  sharp(src("community")).resize(1200, 630).jpeg({ quality: 84 }).toFile("public/og.jpg"),
]);
console.log("images ready");
