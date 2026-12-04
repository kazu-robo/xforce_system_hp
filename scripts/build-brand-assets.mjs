// ロゴ原画像（暗い背景つき）から、透過ロゴ・ファビコン・OGP画像を生成するスクリプト。
// 使い方: node scripts/build-brand-assets.mjs
// 正式なロゴデータ（SVG / 透過PNG）を受け取ったら、このスクリプトは不要になります。
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = 'src/assets/brand/logo-original.webp';
const BG = [14, 18, 24]; // 原画像の背景色（おおよそ）

/** 暗い背景を取り除き、明るさに応じた透過をかけた RGBA を返す */
async function knockOutBackground(region, maskFn) {
  const { data, info } = await sharp(SRC).extract(region).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 3;
      const o = (y * info.width + x) * 4;
      const c = [0, 1, 2].map((k) => Math.max(0, data[i + k] - BG[k]) / (255 - BG[k]));
      let a = Math.max(...c);
      if (a < 0.1 || (maskFn && maskFn(x + region.left, y + region.top))) a = 0;
      // 低い不透明度ほど少しだけ持ち上げ、グローを残しつつ背景ノイズを消す
      const alpha = a === 0 ? 0 : Math.min(1, (a - 0.1) / 0.5);
      out[o] = a ? Math.round((c[0] / a) * 255) : 0;
      out[o + 1] = a ? Math.round((c[1] / a) * 255) : 0;
      out[o + 2] = a ? Math.round((c[2] / a) * 255) : 0;
      out[o + 3] = Math.round(alpha * 255);
    }
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}

await mkdir('public', { recursive: true });

// 1) 横長ロゴ（マーク＋XFORCE）
const full = await knockOutBackground({ left: 160, top: 110, width: 1440, height: 520 });
await full.clone().png().toFile('src/assets/brand/logo.png');

// 2) マークのみ（右側の文字「X」がかからないよう除外）
const markRegion = { left: 160, top: 110, width: 530, height: 520 };
const mark = await knockOutBackground(markRegion, (x, y) => x > 645 && y > 285 && y < 485);
const markPng = await mark.png().toBuffer();
await sharp(markPng).png().toFile('src/assets/brand/logo-mark.png');

// 3) ファビコン・アップルタッチアイコン（暗い背景つきの正方形）
const square = async (size, pad) =>
  sharp({ create: { width: size, height: size, channels: 4, background: { r: 8, g: 11, b: 18, alpha: 1 } } })
    .composite([{ input: await sharp(markPng).resize(size - pad * 2, size - pad * 2, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(), gravity: 'center' }])
    .png();
await (await square(64, 4)).toFile('public/favicon.png');
await (await square(180, 18)).toFile('public/apple-touch-icon.png');

// 4) OGP画像 1200x630
const fullPng = await full.png().toBuffer();
const logoW = 760;
const ogLogo = await sharp(fullPng).resize(logoW).toBuffer();
const ogLogoMeta = await sharp(ogLogo).metadata();
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g" cx="30%" cy="35%" r="80%">
      <stop offset="0" stop-color="#14233f"/><stop offset="1" stop-color="#05070c"/>
    </radialGradient>
    <linearGradient id="line" x1="0" x2="1"><stop offset="0" stop-color="#2f8bff"/><stop offset="1" stop-color="#e8b84a"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <polygon points="860,0 1200,0 1200,630 1060,630" fill="#2f8bff" opacity="0.08"/>
  <polygon points="980,0 1060,0 820,630 740,630" fill="#e8b84a" opacity="0.06"/>
  <rect x="220" y="470" width="760" height="4" fill="url(#line)"/>
  <text x="600" y="540" text-anchor="middle" font-family="Hiragino Sans, Hiragino Kaku Gothic ProN, Noto Sans JP, sans-serif" font-size="40" font-weight="700" fill="#ffffff">システム開発の“常識”を、ぶち壊す。</text>
  <text x="600" y="590" text-anchor="middle" font-family="Hiragino Sans, Hiragino Kaku Gothic ProN, Noto Sans JP, sans-serif" font-size="24" fill="#a9b6cc">初期15万円〜・最短1ヶ月。中小企業のためのオーダーメイドシステム開発</text>
</svg>`;
await sharp(Buffer.from(svg))
  .composite([{ input: ogLogo, left: Math.round((1200 - logoW) / 2), top: Math.round(60 + (380 - ogLogoMeta.height) / 2) }])
  .png()
  .toFile('public/og-image.png');

console.log('brand assets generated');
