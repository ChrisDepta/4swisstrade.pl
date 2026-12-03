import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export async function GET() {
  const filePath = path.join(process.cwd(), "public", "pdf", "regulamin-serwisu.pdf");

  try {
    const file = await readFile(filePath);

    return new NextResponse(file, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="regulamin-serwisu.pdf"',
        "Cache-Control": "public, max-age=86400, immutable",
      },
    });
  } catch (error) {
    console.error("Legacy warranty PDF is unavailable", error);
    return NextResponse.json({ error: "PDF unavailable" }, { status: 404 });
  }
}
