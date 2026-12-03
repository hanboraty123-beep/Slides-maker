#!/usr/bin/env node
import fs from "node:fs/promises";
import path from "node:path";

function parseArgs(argv) {
  const args = { input: "./outputs/html", output: "" };
  for (let i = 2; i < argv.length; i += 1) {
    if (argv[i] === "--input" && argv[i + 1]) args.input = argv[++i];
    else if (argv[i] === "--output" && argv[i + 1]) args.output = argv[++i];
  }
  if (!args.output) args.output = path.join(args.input, "preview.html");
  return args;
}

function extractTitle(html, fallback) {
  const m = html.match(/<title>([^<]+)<\/title>/i);
  return m ? m[1].trim() : fallback;
}

const MIME_BY_EXT = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

function isRemoteOrDataUrl(url) {
  return /^(?:https?:|data:|blob:|mailto:|tel:|#|\/\/)/i.test(url.trim());
}

async function toDataUri(rawRef, baseDir) {
  const cleaned = rawRef.trim().split(/[?#]/)[0];
  if (!cleaned || isRemoteOrDataUrl(cleaned)) return null;
  const ext = path.extname(cleaned).toLowerCase();
  const mime = MIME_BY_EXT[ext];
  if (!mime) return null;
  const resolved = path.resolve(baseDir, decodeURIComponent(cleaned));
  try {
    const buf = await fs.readFile(resolved);
    return `data:${mime};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

async function inlineLocalImages(html, baseDir) {
  const imgRegex = /(<img\b[^>]*?\bsrc=)(["'])([^"']+)\2/gi;
  let result = html;
  const imgMatches = [...html.matchAll(imgRegex)];
  for (const m of imgMatches) {
    const dataUri = await toDataUri(m[3], baseDir);
    if (dataUri) {
      result = result.replace(m[0], `${m[1]}${m[2]}${dataUri}${m[2]}`);
    }
  }

  const cssUrlRegex = /url\((['"]?)([^)'"]+)\1\)/gi;
  const cssMatches = [...result.matchAll(cssUrlRegex)];
  for (const m of cssMatches) {
    const dataUri = await toDataUri(m[2], baseDir);
    if (dataUri) {
      result = result.replace(m[0], `url("${dataUri}")`);
    }
  }
  return result;
}

async function main() {
  const { input, output } = parseArgs(process.argv);
  const inputDir = path.resolve(input);
  const entries = await fs.readdir(inputDir);
  const slideFiles = entries
    .filter((f) => /^slide_\d+.*\.html$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  if (!slideFiles.length) {
    console.error(`No slide_*.html files found in ${inputDir}`);
    process.exit(1);
  }

  const slides = [];
  for (const file of slideFiles) {
    const rawHtml = await fs.readFile(path.join(inputDir, file), "utf8");
    const html = await inlineLocalImages(rawHtml, inputDir);
    slides.push({
      title: extractTitle(html, file.replace(/\.html$/i, "")),
      html,
    });
  }

  const safeJson = JSON.stringify(slides).replace(/<\//g, "<\\/");
  const previewHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Slide Deck Preview (${slides.length} Slides)</title>
  <style>
    :root { color-scheme: light dark; --bg: #0f172a; --card: #1e293b; --fg: #f8fafc; --muted: #94a3b8; --border: #334155; --primary: #3b82f6; }
    @media (prefers-color-scheme: light) { :root { --bg: #f8fafc; --card: #ffffff; --fg: #0f172a; --muted: #475569; --border: #cbd5e1; --primary: #2563eb; } }
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; background: var(--bg); color: var(--fg); font-family: system-ui, -apple-system, sans-serif; display: flex; justify-content: center; }
    .wrap { width: 100%; max-width: 1120px; display: flex; flex-direction: column; gap: 10px; }
    .stage { position: relative; width: 100%; overflow: hidden; border-radius: 10px; border: 1px solid var(--border); background: var(--card); }
    .stage iframe { position: absolute; top: 0; left: 0; width: 1600px; height: 900px; border: 0; transform-origin: top left; display: block; }
    .bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 13px; }
    .btns { display: flex; gap: 6px; }
    button { padding: 6px 12px; border-radius: 6px; border: 1px solid var(--border); background: var(--card); color: var(--fg); cursor: pointer; font: inherit; }
    button:disabled { opacity: 0.4; cursor: default; }
    .meta { color: var(--muted); font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dots { display: flex; gap: 5px; align-items: center; }
    .dot { width: 8px; height: 8px; padding: 0; border: 0; border-radius: 999px; background: var(--border); }
    .dot.active { width: 20px; background: var(--primary); }
  </style>
</head>
<body>
  <div class="wrap">
    <div id="stage" class="stage"><iframe id="slide-frame" title="Slide preview" sandbox="allow-same-origin"></iframe></div>
    <div class="bar">
      <div class="btns"><button id="prev-btn" type="button">← Prev</button><button id="next-btn" type="button">Next →</button></div>
      <div id="slide-meta" class="meta">1 / ${slides.length}</div>
      <div id="dots" class="dots"></div>
    </div>
  </div>
  <script id="slides-data" type="application/json">${safeJson}</script>
  <script>
    const slides = JSON.parse(document.getElementById('slides-data').textContent);
    const stage = document.getElementById('stage'), frame = document.getElementById('slide-frame');
    const prevBtn = document.getElementById('prev-btn'), nextBtn = document.getElementById('next-btn');
    const meta = document.getElementById('slide-meta'), dotsEl = document.getElementById('dots');
    let idx = 0;
    const fitStage = () => { const w = stage.clientWidth; if (!w) return; const s = w / 1600; frame.style.transform = 'scale(' + s + ')'; stage.style.height = Math.round(900 * s) + 'px'; };
    const renderDots = () => { dotsEl.innerHTML = ''; slides.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.title = (i + 1) + '. ' + s.title; b.className = i === idx ? 'dot active' : 'dot'; b.onclick = () => show(i); dotsEl.appendChild(b); }); };
    const show = (n) => { idx = Math.max(0, Math.min(slides.length - 1, n)); frame.srcdoc = slides[idx].html; meta.textContent = (idx + 1) + ' / ' + slides.length + ' · ' + slides[idx].title; prevBtn.disabled = idx === 0; nextBtn.disabled = idx === slides.length - 1; renderDots(); };
    prevBtn.onclick = () => show(idx - 1); nextBtn.onclick = () => show(idx + 1);
    window.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
    new ResizeObserver(fitStage).observe(stage); fitStage(); show(0);
  </script>
</body>
</html>
`;

  const outPath = path.resolve(output);
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, previewHtml, "utf8");
  console.log(`Built ${outPath} (${slides.length} slides)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
