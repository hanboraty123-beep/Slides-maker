import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = process.cwd();

const THEME_GALLERIES = {
  General: {
    label: 'General',
    folder: 'General',
    styles: [
      {
        slug: 'risograph-print',
        name: 'Risograph Print',
        source: 'outputs/rendered/general-previews/slide_01_risograph_print.png',
        caption: 'Two-ink overprint · tactile print craft',
      },
      {
        slug: 'bauhaus-geometry',
        name: 'Bauhaus Geometry',
        source: 'outputs/rendered/general-previews/slide_02_bauhaus_geometry.png',
        caption: 'Flat architectural grid · cobalt + ochre',
      },
      {
        slug: 'neo-brutalism',
        name: 'Neo Brutalism',
        source: 'outputs/rendered/general-previews/slide_03_neo_brutalism.png',
        caption: 'Hard-shadow blocks · high-contrast newsprint',
      },
      {
        slug: 'memphis-pop',
        name: 'Memphis Pop',
        source: 'outputs/rendered/general-previews/slide_04_memphis_pop.png',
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
        source: 'outputs/rendered/general-previews/slide_05_marine_marigold.png',
        caption: 'Deep marine + marigold · Swiss color-blocking',
      },
    ],
  },
  'Playful-Events': {
    label: 'Playful & Events',
    folder: 'Playful-Events',
    styles: [
      {
        slug: 'marquee-game-night',
        name: 'Marquee Game Night',
        source: 'outputs/rendered/playful-events-previews/slide_01_marquee_game_night.png',
        caption: 'Obsidian stage · scarlet & gold marquee plaques',
      },
      {
        slug: 'carnival-storybook',
        name: 'Carnival Storybook',
        source: 'outputs/rendered/playful-events-previews/slide_02_carnival_storybook.png',
        caption: 'Warm cream canvas · flat fairground illustrations',
      },
      {
        slug: 'pixel-arcade',
        name: 'Pixel Arcade',
        source: 'outputs/rendered/playful-events-previews/slide_03_pixel_arcade.png',
        caption: '16-bit sky side-scroller · crisp pixel HUD',
      },
      {
        slug: 'comic-trivia',
        name: 'Comic Trivia',
        source: 'outputs/rendered/playful-events-previews/slide_04_comic_trivia.png',
        caption: 'Periwinkle + yellow · hard-shadow comic cards',
      },
      {
        slug: 'retro-check',
        name: 'Retro Check',
        source: 'outputs/rendered/playful-events-previews/slide_05_retro_check.png',
        caption: '90s wavy checkerboard · coral & teal ribbons',
      },
      {
        slug: 'squiggle-pop',
        name: 'Squiggle Pop',
        source: 'outputs/rendered/playful-events-previews/slide_06_squiggle_pop.png',
        caption: 'Royal cobalt + coral · tubular shadowed squiggles',
      },
      {
        slug: 'mint-bunting',
        name: 'Mint Bunting',
        source: 'outputs/rendered/playful-events-previews/slide_07_mint_bunting.png',
        caption: 'Pastel mint check · scroll banners & bunting',
      },
    ],
  },
  'Education-Research': {
    label: 'Education & Research',
    folder: 'Education-Research',
    styles: [
      {
        slug: 'blueprint-math',
        name: 'Blueprint Math',
        source: 'outputs/rendered/education-research-previews/slide_01_blueprint_math.png',
        caption: 'Cobalt math grid · sunny yellow display & STEM vectors',
      },
      {
        slug: 'blackboard-chalk',
        name: 'Blackboard Chalk',
        source: 'outputs/rendered/education-research-previews/slide_02_blackboard_chalk.png',
        caption: 'Slate chalkboard · monochrome chalk brush & geometry',
      },
      {
        slug: 'science-cloud',
        name: 'Science Cloud',
        source: 'outputs/rendered/education-research-previews/slide_03_science_cloud.png',
        caption: 'Slate navy + ice-blue clouds · flat science lab motifs',
      },
      {
        slug: 'lab-binder',
        name: 'Lab Binder',
        source: 'outputs/rendered/education-research-previews/slide_04_lab_binder.png',
        caption: 'Steel-blue perforated binder · mint-halo lab icons',
      },
      {
        slug: 'halftone-thesis',
        name: 'Halftone Thesis',
        source: 'outputs/rendered/education-research-previews/slide_05_halftone_thesis.png',
        caption: 'Monumental navy Anton · tilted ribbon & halftone dots',
      },
      {
        slug: 'chevron-research',
        name: 'Chevron Research',
        source: 'outputs/rendered/education-research-previews/slide_06_chevron_research.png',
        caption: 'White + royal blue wedges · burnt-orange corner diamonds',
      },
      {
        slug: 'crimson-scholar',
        name: 'Crimson Scholar',
        source: 'outputs/rendered/education-research-previews/slide_07_crimson_scholar.png',
        caption: 'Pure white + vermilion-brick · stepped photo silhouette',
      },
      {
        slug: 'faceted-defense',
        name: 'Faceted Defense',
        source: 'outputs/rendered/education-research-previews/slide_08_faceted_defense.png',
        caption: 'Prussian-navy faceted slabs · golden yellow pills',
      },
      {
        slug: 'midnight-wave',
        name: 'Midnight Wave',
        source: 'outputs/rendered/education-research-previews/slide_09_midnight_wave.png',
        caption: 'Dark slate conference · sculptural mint-to-coral wave',
      },
      {
        slug: 'cobalt-report',
        name: 'Cobalt Report',
        source: 'outputs/rendered/education-research-previews/slide_10_cobalt_report.png',
        caption: 'Vibrant cobalt · ink-outlined yellow & tangerine props',
      },
      {
        slug: 'chalkboard-line',
        name: 'Chalkboard Line',
        source: 'outputs/rendered/education-research-previews/slide_11_chalkboard_line.png',
        caption: 'Matte charcoal · multicolor monoline research doodles',
      },
      {
        slug: 'sketchpad-research',
        name: 'Sketchpad Research',
        source: 'outputs/rendered/education-research-previews/slide_12_sketchpad_research.png',
        caption: 'Mint graph paper · slab display & continuous-line doodles',
      },
    ],
  },
  'Creative-Editorial': {
    label: 'Creative & Editorial',
    folder: 'Creative-Editorial',
    styles: [
      {
        slug: 'terracotta-atelier',
        name: 'Terracotta Atelier',
        source: 'outputs/rendered/creative-editorial-previews/slide_01_terracotta_atelier.png',
        caption: 'Warm cream + forest green · stepped terracotta studio brief',
      },
      {
        slug: 'safety-orange-swiss',
        name: 'Safety Orange Swiss',
        source: 'outputs/rendered/creative-editorial-previews/slide_02_safety_orange_swiss.png',
        caption: 'Alabaster + safety orange · Swiss typographic portfolio',
      },
      {
        slug: 'lime-zine',
        name: 'Lime Zine',
        source: 'outputs/rendered/creative-editorial-previews/slide_03_lime_zine.png',
        caption: '50/50 white & jet black · tilted pastel-lime stickers',
      },
      {
        slug: 'liquid-chrome',
        name: 'Liquid Chrome',
        source: 'outputs/rendered/creative-editorial-previews/slide_04_liquid_chrome.png',
        caption: 'Void black monochrome · sculptural silver & gunmetal cards',
      },
      {
        slug: 'torn-cerulean',
        name: 'Torn Cerulean',
        source: 'outputs/rendered/creative-editorial-previews/slide_05_torn_cerulean.png',
        caption: 'Ripped powder-blue paper · painted rings & circular cutouts',
      },
      {
        slug: 'burgundy-brief',
        name: 'Burgundy Brief',
        source: 'outputs/rendered/creative-editorial-previews/slide_06_burgundy_brief.png',
        caption: 'Deep wine + oatmeal split · clipped Polaroid moodboard',
      },
      {
        slug: 'putty-pixel',
        name: 'Putty Pixel',
        source: 'outputs/rendered/creative-editorial-previews/slide_07_putty_pixel.png',
        caption: 'B&W portrait + acid-lime script · stone-putty Swiss grids',
      },
      {
        slug: 'archival-folder',
        name: 'Archival Folder',
        source: 'outputs/rendered/creative-editorial-previews/slide_08_archival_folder.png',
        caption: 'Sage desk + crimson folders · paperclipped Polaroid prints',
      },
      {
        slug: 'signal-agency',
        name: 'Signal Agency',
        source: 'outputs/rendered/creative-editorial-previews/slide_09_signal_agency.png',
        caption: 'Concrete + asphalt black · signal-red agency pitch',
      },
      {
        slug: 'velvet-folio',
        name: 'Velvet Folio',
        source: 'outputs/rendered/creative-editorial-previews/slide_10_velvet_folio.png',
        caption: 'Deep crimson velvet · light serif & 3-up square contact strip',
      },
    ],
  },
  'Marketing-Sales': {
    label: 'Marketing & Sales',
    folder: 'Marketing-Sales',
    styles: [
      {
        slug: 'obsidian-amber',
        name: 'Obsidian Amber',
        source: 'outputs/rendered/marketing-sales-previews/slide_01_obsidian_amber.png',
        caption: 'Obsidian + tangerine · B&W architecture & white arc dividers',
      },
      {
        slug: 'blush-mint-pitch',
        name: 'Blush Mint Pitch',
        source: 'outputs/rendered/marketing-sales-previews/slide_02_blush_mint_pitch.png',
        caption: 'Off-white grid · rose-pink & sage-mint sketchy agency pitch',
      },
      {
        slug: 'bento-social',
        name: 'Bento Social',
        source: 'outputs/rendered/marketing-sales-previews/slide_03_bento_social.png',
        caption: '1.5px pastel Bento grid · hot-magenta social pop accents',
      },
      {
        slug: 'plum-chartreuse',
        name: 'Plum Chartreuse',
        source: 'outputs/rendered/marketing-sales-previews/slide_04_plum_chartreuse.png',
        caption: 'Deep plum + flat lavender & chartreuse analytics graphics',
      },
      {
        slug: 'ink-knockout',
        name: 'Ink Knockout',
        source: 'outputs/rendered/marketing-sales-previews/slide_05_ink_knockout.png',
        caption: 'Strictly monochrome · solid black knockout title slabs',
      },
    ],
  },
  'Tech-Startup': {
    label: 'Tech & Startup',
    folder: 'Tech-Startup',
    styles: [
      { slug: 'marigold-pitch', name: 'Marigold Pitch', source: 'outputs/rendered/tech-startup-previews/slide_01_marigold_pitch.png', caption: 'Golden marigold + cobalt · flared serif pitch deck' },
      { slug: 'cobalt-acid', name: 'Cobalt Acid', source: 'outputs/rendered/tech-startup-previews/slide_02_cobalt_acid.png', caption: 'Royal navy + acid yellow · massive condensed data poster' },
      { slug: 'bento-console', name: 'Bento Console', source: 'outputs/rendered/tech-startup-previews/slide_03_bento_console.png', caption: 'Charcoal app frame · flat pastel Bento dashboard tiles' },
      { slug: 'prism-launch', name: 'Prism Launch', source: 'outputs/rendered/tech-startup-previews/slide_04_prism_launch.png', caption: 'Porcelain canvas · charcoal KPI slab & violet device frame' },
      { slug: 'graphite-ochre', name: 'Graphite Ochre', source: 'outputs/rendered/tech-startup-previews/slide_05_graphite_ochre.png', caption: 'Grid paper + matte jet slabs · warm ochre product framing' },
      { slug: 'periwinkle-stack', name: 'Periwinkle Stack', source: 'outputs/rendered/tech-startup-previews/slide_06_periwinkle_stack.png', caption: 'Sky periwinkle + indigo ink · isometric hardware stack' },
      { slug: 'iridescent-onyx', name: 'Iridescent Onyx', source: 'outputs/rendered/tech-startup-previews/slide_07_iridescent_onyx.png', caption: 'Matte obsidian · sculpted cobalt-violet-coral ribbons' },
      { slug: 'cyber-wireframe', name: 'Cyber Wireframe', source: 'outputs/rendered/tech-startup-previews/slide_08_cyber_wireframe.png', caption: 'Pitch obsidian · electric cyan wireframes & arched media' },
      { slug: 'midnight-telemetry', name: 'Midnight Telemetry', source: 'outputs/rendered/tech-startup-previews/slide_09_midnight_telemetry.png', caption: 'Midnight navy + sky blue · enterprise split telemetry' },
      { slug: 'violet-pillar', name: 'Violet Pillar', source: 'outputs/rendered/tech-startup-previews/slide_10_violet_pillar.png', caption: 'Matte obsidian · five architectural violet arch pillars' },
      { slug: 'cyan-orbit', name: 'Cyan Orbit', source: 'outputs/rendered/tech-startup-previews/slide_11_cyan_orbit.png', caption: 'Obsidian optics · concentric cyan & magenta orbital rings' },
    ],
  },
  'Business-Finance': {
    label: 'Business & Finance',
    folder: 'Business-Finance',
    styles: [
      { slug: 'mint-ledger', name: 'Mint Ledger', source: 'outputs/rendered/business-finance-previews/slide_01_mint_ledger.png', caption: 'Cool pale mint + teal frame · butter-yellow pill accents' },
      { slug: 'emerald-graph', name: 'Emerald Graph', source: 'outputs/rendered/business-finance-previews/slide_02_emerald_graph.png', caption: 'Emerald graph-grid canvas · cream ledger cards & gold coins' },
      { slug: 'chartreuse-ledger', name: 'Chartreuse Ledger', source: 'outputs/rendered/business-finance-previews/slide_03_chartreuse_ledger.png', caption: 'Pastel chartreuse + forest olive · corner-dot ledger frame' },
      { slug: 'slate-bullion', name: 'Slate Bullion', source: 'outputs/rendered/business-finance-previews/slide_04_slate_bullion.png', caption: 'Pale ice-blue stationery · flared olive serif & slate bands' },
    ],
  },
  Sports: {
    label: 'Sports',
    folder: 'Sports',
    styles: [
      { slug: 'varsity-doodle', name: 'Varsity Doodle', source: 'outputs/rendered/sports-previews/slide_01_varsity_doodle.png', caption: 'Warm cream handbook · olive-brown doodles & pastel badges' },
      { slug: 'indigo-athletics', name: 'Indigo Athletics', source: 'outputs/rendered/sports-previews/slide_02_indigo_athletics.png', caption: 'Crisp white + periwinkle · royal indigo & crimson slabs' },
      { slug: 'sky-sticker-league', name: 'Sky Sticker League', source: 'outputs/rendered/sports-previews/slide_03_sky_sticker_league.png', caption: 'Pastel sky canvas · coral sticker type & cloud cards' },
      { slug: 'pitch-cobalt', name: 'Pitch Cobalt', source: 'outputs/rendered/sports-previews/slide_04_pitch_cobalt.png', caption: 'Cobalt sky + pitch green · viewfinder & tilted tickets' },
      { slug: 'hardcourt-orange', name: 'Hardcourt Orange', source: 'outputs/rendered/sports-previews/slide_05_hardcourt_orange.png', caption: 'Hardcourt orange + white · thick ink-bordered zine slab' },
      { slug: 'court-playbook', name: 'Court Playbook', source: 'outputs/rendered/sports-previews/slide_06_court_playbook.png', caption: 'Warm cream playbook · hardwood court arcs & varsity chips' },
      { slug: 'olive-pitch', name: 'Olive Pitch', source: 'outputs/rendered/sports-previews/slide_07_olive_pitch.png', caption: 'Sage-cream club deck · deep olive type & arch frames' },
      { slug: 'baseline-court', name: 'Baseline Court', source: 'outputs/rendered/sports-previews/slide_08_baseline_court.png', caption: 'Full-bleed overhead court photo · white lines & neon ball' },
      { slug: 'retro-shuttle', name: 'Retro Shuttle', source: 'outputs/rendered/sports-previews/slide_09_retro_shuttle.png', caption: 'Retro beige + moss olive · tall arches & saddle-brown type' },
      { slug: 'grandmaster-gambit', name: 'Grandmaster Gambit', source: 'outputs/rendered/sports-previews/slide_10_grandmaster_gambit.png', caption: 'Deep charcoal + amber wedge · sharp tournament geometry' },
    ],
  },
  Environment: {
    label: 'Environment',
    folder: 'Environment',
    styles: [
      { slug: 'eco-cutout', name: 'Eco Cutout', source: 'outputs/rendered/environment-previews/slide_01_eco_cutout.png', caption: 'Warm cream paper · cut-paper eco-collage & tilted tape strips' },
      { slug: 'zero-waste-scrapbook', name: 'Zero Waste Scrapbook', source: 'outputs/rendered/environment-previews/slide_02_zero_waste_scrapbook.png', caption: 'Graph paper + kraft cardboard · angled Polaroid eco-zine' },
      { slug: 'forest-impact', name: 'Forest Impact', source: 'outputs/rendered/environment-previews/slide_03_forest_impact.png', caption: 'Deep forest green · paper-cut Earth globe & golden cream type' },
      { slug: 'canopy-earth', name: 'Canopy Earth', source: 'outputs/rendered/environment-previews/slide_04_canopy_earth.png', caption: 'Aerial forest canopy · crisp white slab & lime sprout pills' },
      { slug: 'watershed-wash', name: 'Watershed Wash', source: 'outputs/rendered/environment-previews/slide_05_watershed_wash.png', caption: 'Butter-yellow watercolor wash · sand cards & river-blue scenes' },
      { slug: 'biome-atlas', name: 'Biome Atlas', source: 'outputs/rendered/environment-previews/slide_06_biome_atlas.png', caption: 'Icy-blue atlas · color-coded biome photos & climate maps' },
      { slug: 'coastal-eco', name: 'Coastal Eco', source: 'outputs/rendered/environment-previews/slide_07_coastal_eco.png', caption: 'Ivory sky & ocean teal · wind turbines & bordered white pills' },
    ],
  },
  Foods: {
    label: 'Foods',
    folder: 'Foods',
    styles: [
      { slug: 'lantern-noodle', name: 'Lantern Noodle', source: 'outputs/rendered/foods-previews/slide_01_lantern_noodle.png', caption: 'Deep brick red + golden plaques · illustrated Asian bowls' },
      { slug: 'izakaya-polaroid', name: 'Izakaya Polaroid', source: 'outputs/rendered/foods-previews/slide_02_izakaya_polaroid.png', caption: 'Charcoal seigaiha waves · crimson clouds & tilted Polaroids' },
      { slug: 'emerald-fine-dining', name: 'Emerald Fine Dining', source: 'outputs/rendered/foods-previews/slide_03_emerald_fine_dining.png', caption: 'Deep forest emerald + antique gold · moody plated photography' },
      { slug: 'hanok-table', name: 'Hanok Table', source: 'outputs/rendered/foods-previews/slide_04_hanok_table.png', caption: 'Warm rice paper + terracotta · hanok line-art & circular bowls' },
      { slug: 'artisan-bakery', name: 'Artisan Bakery', source: 'outputs/rendered/foods-previews/slide_05_artisan_bakery.png', caption: 'Butter cream + caramel waves · arched pastry photography' },
      { slug: 'sienna-bistro', name: 'Sienna Bistro', source: 'outputs/rendered/foods-previews/slide_06_sienna_bistro.png', caption: 'Warm cream + burnt sienna · sweeping circular photo rings' },
      { slug: 'cocoa-diner', name: 'Cocoa Diner', source: 'outputs/rendered/foods-previews/slide_07_cocoa_diner.png', caption: 'Warm chocolate brown · golden doodles & playful diner food' },
      { slug: 'tablecloth-trivia', name: 'Tablecloth Trivia', source: 'outputs/rendered/foods-previews/slide_08_tablecloth_trivia.png', caption: 'Peach & blue tablecloth grid · 3D comic type & food pairings' },
      { slug: 'lime-harvest', name: 'Lime Harvest', source: 'outputs/rendered/foods-previews/slide_09_lime_harvest.png', caption: 'Chartreuse striped canvas · scalloped green cards & produce' },
    ],
  },
  'Culture-Religion': {
    label: 'Culture & Religion',
    folder: 'Culture-Religion',
    styles: [
      { slug: 'bosphorus-editorial', name: 'Bosphorus Editorial', source: 'outputs/rendered/culture-religion-previews/slide_01_bosphorus_editorial.png', caption: 'Off-white, jet & powder blue · monumental architectural poster' },
      { slug: 'interfaith-warmth', name: 'Interfaith Warmth', source: 'outputs/rendered/culture-religion-previews/slide_02_interfaith_warmth.png', caption: 'Espresso & warm cream · terracotta cards & interfaith emblems' },
      { slug: 'crimson-lantern', name: 'Crimson Lantern', source: 'outputs/rendered/culture-religion-previews/slide_03_crimson_lantern.png', caption: 'Imperial crimson + metallic gold · Chinese lattice & lanterns' },
      { slug: 'sakura-folklore', name: 'Sakura Folklore', source: 'outputs/rendered/culture-religion-previews/slide_04_sakura_folklore.png', caption: 'Warm ivory + sakura blossoms · vermilion torii & folk props' },
      { slug: 'angkor-bronze', name: 'Angkor Bronze', source: 'outputs/rendered/culture-religion-previews/slide_05_angkor_bronze.png', caption: 'Ochre-gold sky + sun-halo · terracotta temples & bronze cards' },
      { slug: 'fiesta-cobalt', name: 'Fiesta Cobalt', source: 'outputs/rendered/culture-religion-previews/slide_06_fiesta_cobalt.png', caption: 'Royal cobalt + crimson stamps · fiesta bunting & yellow stars' },
      { slug: 'marigold-diya', name: 'Marigold Diya', source: 'outputs/rendered/culture-religion-previews/slide_07_marigold_diya.png', caption: 'Royal purple + marigold gold · toran garlands & glowing diyas' },
      { slug: 'ukiyo-vermilion', name: 'Ukiyo Vermilion', source: 'outputs/rendered/culture-religion-previews/slide_08_ukiyo_vermilion.png', caption: 'Rice paper + vermilion sun · seigaiha waves & ukiyo-e arches' },
      { slug: 'emerald-heritage', name: 'Emerald Heritage', source: 'outputs/rendered/culture-religion-previews/slide_09_emerald_heritage.png', caption: 'Alabaster & deep emerald · bold poster type & heritage photos' },
      { slug: 'siam-obsidian', name: 'Siam Obsidian', source: 'outputs/rendered/culture-religion-previews/slide_10_siam_obsidian.png', caption: 'Obsidian slate + sky cyan · blue-graded temple documentary' },
      { slug: 'celadon-scroll', name: 'Celadon Scroll', source: 'outputs/rendered/culture-religion-previews/slide_11_celadon_scroll.png', caption: 'Rice paper + shan-shui washes · tiered teal pagoda & clouds' },
    ],
  },
};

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

function buildInlineWidgetHtml(items, themeLabel) {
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
      <div class="text-xs font-semibold text-[var(--foreground)]">${themeLabel} Theme — Style Previews (click any style to enlarge)</div>
      <div class="text-xs text-[var(--muted-foreground)]">${items.length} styles</div>
    </div>

    <div id="grid" class="grid grid-cols-2 sm:grid-cols-${items.length <= 8 ? 4 : 5} gap-2">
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

async function buildThemeGallery(browser, config) {
  const outDir = path.join(ROOT, 'styles', config.folder, 'previews');
  await fs.mkdir(outDir, { recursive: true });

  const thumbPage = await browser.newPage({
    viewport: { width: 800, height: 450 },
    deviceScaleFactor: 1,
  });
  const miniPage = await browser.newPage({
    viewport: { width: 480, height: 270 },
    deviceScaleFactor: 1,
  });

  const itemsWithData = [];
  for (const style of config.styles) {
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

    const outThumb = path.join(outDir, `${style.slug}.jpg`);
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
        <h1>${config.label} Theme — Style Preview Gallery</h1>
        <div class="sub">${config.styles.length} visual styles</div>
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
  const outGallery = path.join(outDir, 'gallery.jpg');
  await galleryPage.screenshot({
    path: outGallery,
    fullPage: true,
    type: 'jpeg',
    quality: 90,
  });
  await galleryPage.close();

  const widgetHtml = buildInlineWidgetHtml(itemsWithData, config.label);
  await fs.writeFile(path.join(outDir, 'gallery_widget.html'), widgetHtml, 'utf8');

  console.log(`Generated ${config.styles.length} thumbnails + gallery.jpg + gallery_widget.html in ${outDir}`);
}

async function main() {
  const themeArgIdx = process.argv.indexOf('--theme');
  const requestedTheme = themeArgIdx >= 0 ? process.argv[themeArgIdx + 1] : null;
  const targetKeys = requestedTheme
    ? [requestedTheme]
    : Object.keys(THEME_GALLERIES);

  const browser = await launchBrowser();
  try {
    for (const key of targetKeys) {
      const config = THEME_GALLERIES[key];
      if (!config) {
        throw new Error(`Unknown theme "${key}". Available: ${Object.keys(THEME_GALLERIES).join(', ')}`);
      }
      await buildThemeGallery(browser, config);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
