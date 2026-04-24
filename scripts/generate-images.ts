import { GoogleGenAI, PersonGeneration } from "@google/genai";
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

type Variant = "hero" | "wide" | "square";

type ImageSpec = {
  filename: string;
  prompt: string;
  variant: Variant;
};

const STYLE_PREFIX =
  "Documentary photograph, natural lighting, no text, no logos, no watermarks, no visible faces in foreground, professional editorial quality suitable for a government climate-change publication, muted green-gold-earth palette. ";

const SPECS: ImageSpec[] = [
  {
    filename: "hero-main",
    variant: "hero",
    prompt:
      "Wide aerial view of a South African landscape at golden hour: rolling grassland transitioning to township rooftops with solar panels, distant Drakensberg mountains, dramatic sky, warm golden light. Hopeful, resilient, civic mood. 16:9.",
  },
  {
    filename: "welcome-municipal",
    variant: "wide",
    prompt:
      "Medium shot of a modern South African municipal civic building exterior, brick and glass, tree-lined avenue with jacaranda trees, bright daylight, clean composition with negative space at top for overlay.",
  },
  {
    filename: "featured-toolkit",
    variant: "wide",
    prompt:
      "Overhead editorial flat-lay: open planning document, an annotated map of South Africa with provincial boundaries visible, a laptop showing a spreadsheet of climate indicators, a pen, morning light through a window. Blue-green and warm-earth tones.",
  },
  {
    filename: "resource-templates",
    variant: "square",
    prompt:
      "Close-up stack of printed planning documents on a wooden desk, a fountain pen resting on top, soft diffused window light, muted earth tones.",
  },
  {
    filename: "resource-assessment",
    variant: "square",
    prompt:
      "Scientist's hands holding a clipboard next to a rain gauge in a South African veld at dawn, soft-focus background of grasses, documentary feel.",
  },
  {
    filename: "resource-municipalities",
    variant: "square",
    prompt:
      "Aerial view of a small South African town showing district boundaries as faint cartographic overlay lines, golden-hour lighting, patchwork of fields and buildings.",
  },
  {
    filename: "resource-stakeholder",
    variant: "square",
    prompt:
      "Top-down view of a roundtable meeting: hands gesturing over a printed map of South Africa, notebooks, coffee cups and a pitcher of water, no faces visible, editorial lighting.",
  },
  {
    filename: "resource-other",
    variant: "square",
    prompt:
      "Library reading room corner with climate science reports stacked on a reading desk, bookshelves in soft focus, warm afternoon daylight through tall windows.",
  },
  {
    filename: "sector-agriculture",
    variant: "wide",
    prompt:
      "South African farmland: rows of maize in the Free State under a big dramatic sky, two workers as small silhouettes in the middle distance, golden light, classic agricultural landscape.",
  },
  {
    filename: "sector-coastal",
    variant: "wide",
    prompt:
      "Cape Town coastline: waves meeting an eroded rocky cliff, Table Mountain silhouette in far distance, harbour infrastructure as small elements, overcast dramatic light, muted blue-grey tones.",
  },
  {
    filename: "sector-health",
    variant: "wide",
    prompt:
      "Rural South African clinic exterior, single-storey brick building with a pitched tin roof, acacia tree in the foreground, bright afternoon daylight, no patients or faces visible, quiet clean mood.",
  },
  {
    filename: "sector-water",
    variant: "wide",
    prompt:
      "Large dam wall with water flowing over the spillway, engineering infrastructure visible, scrubland and aloe plants surrounding, afternoon light, muted teal-green palette.",
  },
  {
    filename: "sector-biodiversity",
    variant: "wide",
    prompt:
      "Fynbos wildflowers in full bloom in the Cape floral kingdom: proteas and ericas, soft morning light, macro-to-wide composition with blurred mountain in the background.",
  },
  {
    filename: "sector-settlements",
    variant: "wide",
    prompt:
      "Aerial view of mixed formal and informal housing on the outskirts of Johannesburg: colourful rooftops, tree-lined streets, small green spaces, hopeful composition, late afternoon light.",
  },
  {
    filename: "cta-background",
    variant: "wide",
    prompt:
      "Long-exposure photograph of stars over a Karoo landscape, silhouette of a lone acacia tree against a deep blue-green night sky with visible Milky Way, cinematic, very low light.",
  },
];

const SIZES: Record<Variant, { w: number; h: number }> = {
  hero: { w: 1600, h: 900 },
  wide: { w: 1400, h: 788 },
  square: { w: 800, h: 800 },
};

const ASPECT: Record<Variant, "16:9" | "4:3" | "1:1"> = {
  hero: "16:9",
  wide: "16:9",
  square: "1:1",
};

async function loadEnv() {
  try {
    const raw = await fs.readFile(
      path.join(process.cwd(), ".env.local"),
      "utf8",
    );
    for (const line of raw.split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
    }
  } catch {
    // no .env.local
  }
}

async function generateOne(ai: GoogleGenAI, spec: ImageSpec, outDir: string) {
  const outPath = path.join(outDir, `${spec.filename}.jpg`);
  try {
    await fs.access(outPath);
    console.log(`  skip   ${spec.filename}.jpg (exists)`);
    return { filename: spec.filename, status: "skipped" as const };
  } catch {
    // generate it
  }

  const full = STYLE_PREFIX + spec.prompt;
  const size = SIZES[spec.variant];

  const res = await ai.models.generateImages({
    model: "imagen-4.0-generate-001",
    prompt: full,
    config: {
      numberOfImages: 1,
      aspectRatio: ASPECT[spec.variant],
      personGeneration: PersonGeneration.ALLOW_ADULT,
    },
  });

  const images = res.generatedImages ?? [];
  if (!images.length || !images[0].image?.imageBytes) {
    throw new Error(`no image returned for ${spec.filename}`);
  }

  const buf = Buffer.from(images[0].image.imageBytes, "base64");
  await sharp(buf)
    .resize(size.w, size.h, { fit: "cover" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outPath);

  const stat = await fs.stat(outPath);
  console.log(
    `  ok     ${spec.filename}.jpg  ${size.w}×${size.h}  ${(stat.size / 1024).toFixed(0)} KB`,
  );
  return { filename: spec.filename, status: "generated" as const };
}

async function main() {
  await loadEnv();
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    console.error(
      "GEMINI_API_KEY missing. Set it in .env.local or the environment.",
    );
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey: key });
  const outDir = path.join(process.cwd(), "public", "images");
  await fs.mkdir(outDir, { recursive: true });

  console.log(`Generating ${SPECS.length} image(s) → public/images/`);
  const results: { filename: string; status: string; error?: string }[] = [];
  for (const spec of SPECS) {
    try {
      const r = await generateOne(ai, spec, outDir);
      results.push(r);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error(`  FAIL   ${spec.filename}: ${msg}`);
      results.push({
        filename: spec.filename,
        status: "failed",
        error: msg,
      });
    }
  }

  const credits = {
    generatedAt: new Date().toISOString(),
    model: "imagen-4.0-generate-001",
    source: "Google Gemini / Imagen",
    license: "AI-generated; no real persons, locations, or logos depicted",
    images: SPECS.map((s) => ({
      file: `${s.filename}.jpg`,
      prompt: s.prompt,
      variant: s.variant,
    })),
  };
  await fs.writeFile(
    path.join(outDir, "credits.json"),
    JSON.stringify(credits, null, 2),
  );

  const ok = results.filter((r) => r.status !== "failed").length;
  console.log(`\nDone. ${ok}/${SPECS.length} images ready.`);
  if (results.some((r) => r.status === "failed")) process.exit(2);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
