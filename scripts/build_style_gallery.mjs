import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'styles', 'General', 'previews');

const STYLES = [
  {
    slug: 'risograph-print',
    name: 'Risograph Print',
    source: 'outputs/rendered/slide_03_style_c.png',
    caption: 'Two-ink overprint · tactile print craft',
  },
  {
    slug: 'bauhaus-geometry',
    name: 'Bauhaus Geometry',
    source: 'outputs/rendered/slide_04_style_d.png',
    caption: 'Flat architectural grid · cobalt + ochre',
  },
  {
    slug: 'neo-brutalism',
    name: 'Neo Brutalism',
    source: 'outputs/rendered/slide_07_style_g.png',
    caption: 'Hard-shadow blocks · high-contrast newsprint',
  },
  {
    slug: 'memphis-pop',
    name: 'Memphis Pop',
    source: 'outputs/rendered/slide_10_style_j.png',
    caption: 'Playful geometric collisions · crisp outlines',
  },
  {
    slug: 'diagonal-cobalt',
    name: 'Diagonal Cobalt',
    source: 'outputs/rendered/style-k-meridien-q3/slide_01.png',
    caption: 'Obsidian + cobalt · 45° executive geometry',
  },
  {
    slug: 'seminar-geometric',
    name: 'Seminar Geometric',
    source: 'outputs/rendered/style-l-urban-heat-seminar/slide_01.png',
    caption: 'Bauhaus-retro matte · tangerine vector bursts',
  },
  {
    slug: 'noir-ribbon',
    name: 'Noir Ribbon',
    source: 'outputs/rendered/style-m-atelier-kuro-pitch/slide_01.png',
    caption: 'Dark charcoal monochrome · stippled ribbon',
  },
  {
    slug: 'grid-doodle',
    name: 'Grid Doodle',
    source: 'outputs/rendered/style-n-grid-doodle-preview/slide_01.png',
    caption: 'Graph-paper notebook · offset-stroked blobs',
  },
  {
    slug: 'cobalt-volt',
    name: 'Cobalt Volt',
    source: 'outputs/rendered/style-o-cobalt-volt-preview/slide_01.png',
    caption: 'Royal cobalt canvas · electric volt accents',
  },
  {
    slug: 'marine-marigold',
    name: 'Marine Marigold',
    source: 'outputs/rendered/style-p-marine-marigold-preview/slide_01.png',
    caption: 'Deep marine + marigold · Swiss color-blocking',
  },
];

async function toDataUrl(filePath) {
  const buf = await fs.readFile(filePath);
  const ext = path.extname(filePath).toLowerCase().replace('.', '') || 'png';
  const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png';
  return `data:${mime};base64,${buf.toString('base64')}`;
}

async function launchBrowser() {
  try {
    return await chromium.launch();
  } catch (err) {
    for (const channel of ['msedge', 'chrome']) {
      try {
        return await chromium.launch({ channel });
      } catch {
        // try next installed browser channel
      }
    }
    throw err;
  }
}

function buildInlineWidgetHtml(items) {
  const cards = items
    .map(
      (s, idx) => `
      <button type="button" data-idx="${idx}"
        class="style-card group text-left rounded-md overflow-hidden border border-[var(--card-border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors focus:outline-none focus:ring-1 focus:ring-[var(--primary)]">
        <div class="aspect-video w-full overflow-hidden bg-black/10">
          <img data-thumb="${idx}" alt="${s.name}" class="w-full h-full object-cover block group-hover:scale-[1.03] transition-transform duration-150" />
        </div>
        <div class="px-2 py-1.5">
          <div class="text-xs font-semibold text-[var(--foreground)] truncate">${s.name}</div>
        </div>
      </button>`
    )
    .join('\n');

  const metaJson = JSON.stringify(
    items.map((s) => ({
      name: s.name,
      caption: s.caption,
      img: s.thumbDataUrl,
    }))
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
</head>
<body class="bg-transparent text-[var(--foreground)] antialiased p-0 m-0">
  <div class="py-2 space-y-2.5 min-w-0">
    <div class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[var(--card-border)]">
      <div class="text-xs font-semibold text-[var(--foreground)]">General Theme — Style Previews (click any style to enlarge)</div>
      <div class="text-xs text-[var(--muted-foreground)]">10 styles</div>
    </div>

    <div id="grid" class="grid grid-cols-2 sm:grid-cols-5 gap-2">
      ${cards}
    </div>

    <div id="preview" class="hidden rounded-md border border-[var(--card-border)] bg-[var(--card)] p-2.5 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <div class="min-w-0">
          <span id="preview-name" class="text-xs font-semibold text-[var(--foreground)]"></span>
          <span id="preview-caption" class="text-xs text-[var(--muted-foreground)] ml-2"></span>
        </div>
        <button id="close-btn" type="button" class="text-xs px-2 py-0.5 rounded border border-[var(--card-border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Back to grid</button>
      </div>
      <div class="w-full max-w-[560px] mx-auto aspect-video overflow-hidden rounded border border-[var(--card-border)]">
        <img id="preview-img" src="" alt="" class="w-full h-full object-cover block" />
      </div>
    </div>
  </div>

  <script>
    const ITEMS = ${metaJson};
    document.querySelectorAll('img[data-thumb]').forEach((img) => {
      const item = ITEMS[Number(img.dataset.thumb)];
      if (item) img.src = item.img;
    });
    const grid = document.getElementById('grid');
    const preview = document.getElementById('preview');
    const pName = document.getElementById('preview-name');
    const pCaption = document.getElementById('preview-caption');
    const pImg = document.getElementById('preview-img');
    const closeBtn = document.getElementById('close-btn');

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.style-card');
      if (!card) return;
      const item = ITEMS[Number(card.dataset.idx)];
      if (!item) return;
      pName.textContent = item.name;
      pCaption.textContent = item.caption;
      pImg.src = item.img;
      pImg.alt = item.name;
      grid.classList.add('hidden');
      preview.classList.remove('hidden');
    });

    closeBtn.addEventListener('click', () => {
      preview.classList.add('hidden');
      grid.classList.remove('hidden');
    });
  </script>
</body>
</html>`;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const browser = await launchBrowser();
  try {
    // 1. Render lightweight 800x450 JPEG thumbnails for each style
    const thumbPage = await browser.newPage({
      viewport: { width: 800, height: 450 },
      deviceScaleFactor: 1,
    });
    const miniPage = await browser.newPage({
      viewport: { width: 480, height: 270 },
      deviceScaleFactor: 1,
    });

    const itemsWithData = [];
    for (const style of STYLES) {
      const absSource = path.join(ROOT, style.source);
      const dataUrl = await toDataUrl(absSource);

      await thumbPage.setContent(
        `<!doctype html>
        <html>
          <head><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:800px;height:450px;overflow:hidden;background:#000}img{width:800px;height:450px;display:block;object-fit:cover}</style></head>
          <body><img src="${dataUrl}" /></body>
        </html>`,
        { waitUntil: 'load' }
      );

      const outThumb = path.join(OUT_DIR, `${style.slug}.jpg`);
      await thumbPage.screenshot({
        path: outThumb,
        type: 'jpeg',
        quality: 86,
      });

      await miniPage.setContent(
        `<!doctype html>
        <html>
          <head><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:480px;height:270px;overflow:hidden;background:#000}img{width:480px;height:270px;display:block;object-fit:cover}</style></head>
          <body><img src="${dataUrl}" /></body>
        </html>`,
        { waitUntil: 'load' }
      );
      const miniBuf = await miniPage.screenshot({
        type: 'jpeg',
        quality: 76,
      });
      const thumbDataUrl = `data:image/jpeg;base64,${miniBuf.toString('base64')}`;

      itemsWithData.push({ ...style, dataUrl, thumbDataUrl });
    }
    await thumbPage.close();
    await miniPage.close();

    // 2. Render combined 2-column x 5-row comparison gallery sheet (clean style names only)
    const cardsHtml = itemsWithData
      .map(
        (s) => `
        <article class="card">
          <div class="frame">
            <img src="${s.dataUrl}" alt="${s.name}" />
          </div>
          <div class="meta">
            <span class="name">${s.name}</span>
            <span class="caption">${s.caption}</span>
          </div>
        </article>`
      )
      .join('\n');

    const galleryHtml = `<!doctype html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            width: 1600px;
            background: #f1f3f5;
            color: #111827;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            padding: 36px 40px 44px;
          }
          header {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            margin-bottom: 24px;
          }
          h1 {
            font-size: 28px;
            font-weight: 800;
            letter-spacing: -0.02em;
            color: #111827;
          }
          .sub {
            font-size: 15px;
            color: #4b5563;
            font-weight: 500;
          }
          .grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 24px 28px;
          }
          .card {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }
          .frame {
            width: 100%;
            aspect-ratio: 16 / 9;
            background: #ffffff;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            overflow: hidden;
            box-shadow: 0 2px 6px rgba(17, 24, 39, 0.06);
          }
          .frame img {
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover;
          }
          .meta {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 0 2px;
          }
          .name {
            font-size: 18px;
            font-weight: 700;
            color: #111827;
            flex-shrink: 0;
          }
          .caption {
            font-size: 14px;
            color: #4b5563;
            margin-left: auto;
            text-align: right;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        </style>
      </head>
      <body>
        <header>
          <h1>General Theme — Style Preview Gallery</h1>
          <div class="sub">10 visual styles</div>
        </header>
        <section class="grid">
          ${cardsHtml}
        </section>
      </body>
    </html>`;

    const galleryPage = await browser.newPage({
      viewport: { width: 1600, height: 1000 },
      deviceScaleFactor: 1,
    });
    await galleryPage.setContent(galleryHtml, { waitUntil: 'load' });
    const outGallery = path.join(OUT_DIR, 'gallery.jpg');
    await galleryPage.screenshot({
      path: outGallery,
      fullPage: true,
      type: 'jpeg',
      quality: 90,
    });
    await galleryPage.close();

    // 3. Write self-contained inline chat HTML widget (<= 440px tall, clean names, click-to-enlarge)
    const widgetHtml = buildInlineWidgetHtml(itemsWithData);
    await fs.writeFile(path.join(OUT_DIR, 'gallery_widget.html'), widgetHtml, 'utf8');

    console.log(`Generated ${STYLES.length} thumbnails + gallery.jpg + gallery_widget.html in ${OUT_DIR}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
