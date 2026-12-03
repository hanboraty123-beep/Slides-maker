import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function parseArgs(argv) {
  let dir = path.join(os.homedir(), '.slides-maker', 'custom-styles');
  for (let i = 2; i < argv.length; i += 1) {
    if (argv[i] === '--dir' && argv[i + 1]) {
      dir = path.resolve(argv[i + 1]);
      i += 1;
    }
  }
  return { dir };
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function slugToTitle(slug) {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

async function parseReadmeMetadata(customDir) {
  const meta = new Map();
  const readmePath = path.join(customDir, 'README.md');
  try {
    const content = await fs.readFile(readmePath, 'utf8');
    for (const line of content.split(/\r?\n/)) {
      if (!line.trim().startsWith('|')) continue;
      const cells = line
        .split('|')
        .map((c) => c.trim())
        .filter((c, idx, arr) => !(idx === 0 && c === '') && !(idx === arr.length - 1 && c === ''));
      if (cells.length < 3) continue;
      const fileMatch = cells[1].match(/([a-z0-9-]+)\.md/i);
      if (!fileMatch) continue;
      const slug = fileMatch[1].toLowerCase();
      const name = cells[0].replace(/\*\*/g, '').trim() || slugToTitle(slug);
      const caption = cells[2].trim();
      meta.set(slug, { name, caption });
    }
  } catch {
    // README.md is optional when reading metadata
  }
  return meta;
}

async function toDataUrl(filePath) {
  const buf = await fs.readFile(filePath);
  const ext = path.extname(filePath).toLowerCase().replace('.', '') || 'jpg';
  const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png';
  return `data:${mime};base64,${buf.toString('base64')}`;
}

async function loadPlaywright() {
  try {
    const mod = await import('playwright');
    return mod.chromium;
  } catch {
    return null;
  }
}

async function launchBrowser(chromium) {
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

function buildInlineWidgetHtml(items, themeLabel) {
  const cards = items
    .map(
      (s, idx) => `
      <button type="button" data-idx="${idx}"
        class="style-card group text-left rounded-md overflow-hidden border border-[var(--card-border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors focus:outline-none focus:ring-1 focus:ring-[var(--primary)]">
        <div class="aspect-video w-full overflow-hidden bg-black/10">
          <img data-thumb="${idx}" alt="${escapeHtml(s.name)}" class="w-full h-full object-cover block group-hover:scale-[1.03] transition-transform duration-150" />
        </div>
        <div class="px-2 py-1.5">
          <div class="text-xs font-semibold text-[var(--foreground)] truncate">${escapeHtml(s.name)}</div>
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

  const cols = items.length <= 2 ? 2 : items.length <= 8 ? 4 : 5;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
</head>
<body class="bg-transparent text-[var(--foreground)] antialiased p-0 m-0">
  <div class="py-2 space-y-2.5 min-w-0">
    <div class="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[var(--card-border)]">
      <div class="text-xs font-semibold text-[var(--foreground)]">${escapeHtml(themeLabel)} — Style Previews (click any style to enlarge)</div>
      <div class="text-xs text-[var(--muted-foreground)]">${items.length} ${items.length === 1 ? 'style' : 'styles'}</div>
    </div>

    <div id="grid" class="grid grid-cols-2 sm:grid-cols-${cols} gap-2">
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
  const { dir } = parseArgs(process.argv);
  const previewsDir = path.join(dir, 'previews');

  let dirEntries = [];
  try {
    dirEntries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    console.log(`No custom styles directory found at ${dir}. Skipping gallery build.`);
    return;
  }

  const styleSlugs = dirEntries
    .filter((e) => e.isFile() && e.name.endsWith('.md') && e.name.toLowerCase() !== 'readme.md')
    .map((e) => e.name.replace(/\.md$/i, ''))
    .sort();

  if (styleSlugs.length === 0) {
    console.log(`No custom style files found in ${dir}. Skipping gallery build.`);
    return;
  }

  await fs.mkdir(previewsDir, { recursive: true });
  const readmeMeta = await parseReadmeMetadata(dir);

  const chromium = await loadPlaywright();
  if (!chromium) {
    console.log('Playwright is not installed in this environment. Falling back cleanly to text descriptions.');
    return;
  }

  let browser;
  try {
    browser = await launchBrowser(chromium);
  } catch (err) {
    console.log(`Browser launch unavailable (${err.message}). Falling back cleanly to text descriptions.`);
    return;
  }

  try {
    const slidePage = await browser.newPage({
      viewport: { width: 1600, height: 900 },
      deviceScaleFactor: 1,
    });
    const thumbPage = await browser.newPage({
      viewport: { width: 800, height: 450 },
      deviceScaleFactor: 1,
    });
    const miniPage = await browser.newPage({
      viewport: { width: 480, height: 270 },
      deviceScaleFactor: 1,
    });

    const itemsWithData = [];

    for (const slug of styleSlugs) {
      const htmlPath = path.join(previewsDir, `${slug}.html`);
      const jpgPath = path.join(previewsDir, `${slug}.jpg`);

      let hasHtml = false;
      try {
        await fs.access(htmlPath);
        hasHtml = true;
      } catch {
        hasHtml = false;
      }

      if (hasHtml) {
        await slidePage.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
        await slidePage.evaluate(async () => {
          if (document.fonts && document.fonts.ready) await document.fonts.ready;
        });
        const fullBuf = await slidePage.screenshot({ type: 'png' });
        const fullDataUrl = `data:image/png;base64,${fullBuf.toString('base64')}`;

        await thumbPage.setContent(
          `<!doctype html><html><head><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:800px;height:450px;overflow:hidden;background:#000}img{width:800px;height:450px;display:block;object-fit:cover}</style></head><body><img src="${fullDataUrl}" /></body></html>`,
          { waitUntil: 'load' }
        );
        await thumbPage.screenshot({ path: jpgPath, type: 'jpeg', quality: 86 });
      }

      let hasJpg = false;
      try {
        await fs.access(jpgPath);
        hasJpg = true;
      } catch {
        hasJpg = false;
      }

      if (!hasJpg) continue;

      const dataUrl = await toDataUrl(jpgPath);
      await miniPage.setContent(
        `<!doctype html><html><head><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:480px;height:270px;overflow:hidden;background:#000}img{width:480px;height:270px;display:block;object-fit:cover}</style></head><body><img src="${dataUrl}" /></body></html>`,
        { waitUntil: 'load' }
      );
      const miniBuf = await miniPage.screenshot({ type: 'jpeg', quality: 76 });
      const thumbDataUrl = `data:image/jpeg;base64,${miniBuf.toString('base64')}`;

      const info = readmeMeta.get(slug.toLowerCase()) || {
        name: slugToTitle(slug),
        caption: 'Custom user style',
      };
      itemsWithData.push({ slug, name: info.name, caption: info.caption, dataUrl, thumbDataUrl });
    }

    await slidePage.close();
    await thumbPage.close();
    await miniPage.close();

    if (itemsWithData.length === 0) {
      console.log(`No preview HTML or JPG thumbnails found in ${previewsDir}. Skipping gallery build.`);
      return;
    }

    const cardsHtml = itemsWithData
      .map(
        (s) => `
      <article class="card">
        <div class="frame">
          <img src="${s.dataUrl}" alt="${escapeHtml(s.name)}" />
        </div>
        <div class="meta">
          <span class="name">${escapeHtml(s.name)}</span>
          <span class="caption">${escapeHtml(s.caption)}</span>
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
        header { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 24px; }
        h1 { font-size: 28px; font-weight: 800; letter-spacing: -0.02em; color: #111827; }
        .sub { font-size: 15px; color: #4b5563; font-weight: 500; }
        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px 28px; }
        .card { display: flex; flex-direction: column; gap: 10px; }
        .frame { width: 100%; aspect-ratio: 16 / 9; background: #ffffff; border: 1px solid #d1d5db; border-radius: 6px; overflow: hidden; box-shadow: 0 2px 6px rgba(17, 24, 39, 0.06); }
        .frame img { width: 100%; height: 100%; display: block; object-fit: cover; }
        .meta { display: flex; align-items: center; gap: 12px; padding: 0 2px; }
        .name { font-size: 18px; font-weight: 700; color: #111827; flex-shrink: 0; }
        .caption { font-size: 14px; color: #4b5563; margin-left: auto; text-align: right; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      </style>
    </head>
    <body>
      <header>
        <h1>My Styles — Custom Style Preview Gallery</h1>
        <div class="sub">${itemsWithData.length} custom ${itemsWithData.length === 1 ? 'style' : 'styles'}</div>
      </header>
      <section class="grid">${cardsHtml}</section>
    </body>
  </html>`;

    const galleryPage = await browser.newPage({
      viewport: { width: 1600, height: 1000 },
      deviceScaleFactor: 1,
    });
    await galleryPage.setContent(galleryHtml, { waitUntil: 'load' });
    await galleryPage.screenshot({
      path: path.join(previewsDir, 'gallery.jpg'),
      fullPage: true,
      type: 'jpeg',
      quality: 90,
    });
    await galleryPage.close();

    const widgetHtml = buildInlineWidgetHtml(itemsWithData, 'My Styles');
    await fs.writeFile(path.join(previewsDir, 'gallery_widget.html'), widgetHtml, 'utf8');

    console.log(`Generated ${itemsWithData.length} custom style preview(s) + gallery.jpg + gallery_widget.html in ${previewsDir}`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
