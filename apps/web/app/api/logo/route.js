import { readFile } from "fs/promises";

const LOGO_PATH =
  "/Users/shreyanadagowda/.cursor/projects/Users-shreyanadagowda-eileithyia/assets/Screenshot_2026-04-15_at_9.55.19_PM-e3c27669-4af6-4424-ab65-6db0c53660b5.png";

export async function GET() {
  try {
    const data = await readFile(LOGO_PATH);
    return new Response(data, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400"
      }
    });
  } catch (_error) {
    return new Response("Logo not found", { status: 404 });
  }
}
