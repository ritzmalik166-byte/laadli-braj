// Cuts the master plan's parrot into the parts that move: the wing off the flying bird, the head off the
// perched one (without its twig: it sits on the tabs). Every part keeps the full square, so they stack in place.
//   node scripts/plan-parrot.mjs
import sharp from "sharp";

const poly = (...p) => `<polygon points="${p.join(" ")}"/>`;
const part = async (from, name, keep, drop = "") => {
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><defs><filter id="s"><feGaussianBlur stdDeviation="2"/></filter><mask id="m"><g filter="url(#s)"><g fill="#fff">${keep}</g><g fill="#000">${drop}</g></g></mask></defs><rect width="1024" height="1024" fill="#fff" mask="url(#m)"/></svg>`);
  const cut = await sharp(`assets-src/${from}.png`).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  await sharp(cut).resize(420).webp({ quality: 88, alphaQuality: 95 }).toFile(`public/art/${name}.webp`);
};

const bird = poly("480,60", "790,60", "790,240", "700,252", "690,340", "640,440", "575,512", "545,520", "520,535", "488,548", "440,580", "418,612", "392,672", "345,750", "290,856", "205,990", "150,990", "325,650", "350,590", "300,630", "260,600", "350,470", "420,300")
  + poly("545,512", "600,510", "622,535", "622,566", "606,578", "592,571", "586,546", "560,530") + poly("485,540", "520,531", "550,555", "561,585", "553,606", "530,614", "519,601", "529,581", "505,567", "487,568");
const everything = '<rect width="1024" height="1024"/>';

await Promise.all([
  part("parrot-perched", "parrot-sit-body", bird, poly("540,40", "800,40", "800,234", "672,232", "610,218", "560,182")),
  part("parrot-perched", "parrot-sit-head", poly("480,40", "800,40", "800,250", "672,251", "604,240", "550,206", "538,180")),
  part("parrot-flying", "parrot-fly-body", everything, poly("300,0", "720,0", "728,440", "690,495", "600,576", "520,608", "300,640")),
  part("parrot-flying", "parrot-fly-wing", poly("300,0", "690,0", "720,330", "704,440", "716,500", "690,530", "620,585", "520,616", "300,640")),
]);
console.log("parrot ready");
