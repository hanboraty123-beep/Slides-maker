# Inline Chat Preview Widget (HTML Decks)

Provide an interactive 16:9 slide viewer when delivering HTML decks:

- **Antigravity (`1–6` slides, or when inline preview is requested):** Save a self-contained `deck_preview.html` in the conversation's **artifact directory** via `write_file` with `ArtifactMetadata` (`UserFacing: true`, `RequestFeedback: false`), then include `<agent-embed src="file:///<artifact_path>/deck_preview.html"></agent-embed>` in your reply.
- **Large decks (`7+` slides) or CLI hosts (Claude Code / Codex):** Run `node ./scripts/build_chat_preview.mjs --input ./outputs/html --output ./outputs/html/preview.html` (zero LLM output tokens) and link `preview.html` + individual slides.

## Key Rules (`generative_ui`)
1. Always create the artifact via `write_file` with `ArtifactMetadata` (never only via shell script).
2. Embed each slide's HTML inside `<script id="slides-data" type="application/json">` (escaping `</` as `<\/`) and render via `<iframe id="slide-frame" sandbox="allow-same-origin">` using `frame.srcdoc` (never `src="file://..."`). If slides reference local images (e.g., `./assets/photo.jpg`), inline them as base64 `data:` URIs inside the preview copy (done automatically by `scripts/build_chat_preview.mjs`) because `srcdoc` iframes cannot resolve relative file paths.
3. Scale the native `1600x900` iframe responsively via `ResizeObserver` (`scale = stage.clientWidth / 1600`; `stage.style.height = Math.round(900 * scale) + 'px'`).
4. Keep inline height `<= 450px`: flush layout (`bg-transparent p-0 m-0`), single compact Prev/Next/dots bar, semantic tokens (`--foreground`, `--muted-foreground`, `--card`, `--card-border`, `--primary`), no `100vh`/`h-screen`, no `height` attribute on `<agent-embed>`.

## Compact `deck_preview.html` Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js"></script>
  <style>
    .stage { position: relative; width: 100%; overflow: hidden; border-radius: 10px; border: 1px solid var(--card-border); background: var(--card); }
    .stage iframe { position: absolute; top: 0; left: 0; width: 1600px; height: 900px; border: 0; transform-origin: top left; display: block; }
  </style>
</head>
<body class="bg-transparent text-[var(--foreground)] antialiased p-0 m-0">
  <div class="py-1 space-y-2 min-w-0">
    <div id="stage" class="stage"><iframe id="slide-frame" title="Slide preview" sandbox="allow-same-origin"></iframe></div>
    <div class="flex items-center justify-between gap-2 text-xs pt-0.5 min-w-0">
      <div class="flex items-center gap-1.5 shrink-0">
        <button id="prev-btn" type="button" class="px-2.5 py-1 rounded-md border border-[var(--card-border)] bg-[var(--card)] text-[var(--foreground)] hover:opacity-85 disabled:opacity-40 cursor-pointer disabled:cursor-default">← Prev</button>
        <button id="next-btn" type="button" class="px-2.5 py-1 rounded-md border border-[var(--card-border)] bg-[var(--card)] text-[var(--foreground)] hover:opacity-85 disabled:opacity-40 cursor-pointer disabled:cursor-default">Next →</button>
      </div>
      <div id="slide-meta" class="truncate text-[var(--muted-foreground)] font-medium text-center min-w-0">1 / 1</div>
      <div id="dots" class="flex items-center gap-1 shrink-0"></div>
    </div>
  </div>
  <!-- [{ "title": "Cover", "html": "<!DOCTYPE html>..." }] with "</" escaped as "<\/" -->
  <script id="slides-data" type="application/json">[]</script>
  <script>
    const slides = JSON.parse(document.getElementById('slides-data').textContent);
    const stage = document.getElementById('stage'), frame = document.getElementById('slide-frame');
    const prevBtn = document.getElementById('prev-btn'), nextBtn = document.getElementById('next-btn');
    const meta = document.getElementById('slide-meta'), dotsEl = document.getElementById('dots');
    let idx = 0;
    const fitStage = () => { const w = stage.clientWidth; if (!w) return; const s = w / 1600; frame.style.transform = `scale(${s})`; stage.style.height = Math.round(900 * s) + 'px'; };
    const renderDots = () => { dotsEl.innerHTML = ''; slides.forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.title = `${i + 1}. ${s.title}`; b.className = i === idx ? 'w-5 h-2 rounded-full bg-[var(--primary)] cursor-pointer transition-all' : 'w-2 h-2 rounded-full bg-[var(--card-border)] hover:opacity-80 cursor-pointer transition-all'; b.onclick = () => show(i); dotsEl.appendChild(b); }); };
    const show = (n) => { if (!slides.length) return; idx = Math.max(0, Math.min(slides.length - 1, n)); frame.srcdoc = slides[idx].html; meta.textContent = `${idx + 1} / ${slides.length} · ${slides[idx].title}`; prevBtn.disabled = idx === 0; nextBtn.disabled = idx === slides.length - 1; renderDots(); };
    prevBtn.onclick = () => show(idx - 1); nextBtn.onclick = () => show(idx + 1);
    window.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
    new ResizeObserver(fitStage).observe(stage); fitStage(); show(0);
  </script>
</body>
</html>
```
