import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_BYTES = 5 * 1024 * 1024;
const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Choose a dish photo to upload." }, { status: 400 });
    }

    const extension = EXTENSIONS[file.type];
    if (!extension) {
      return NextResponse.json(
        { error: "Use a JPG, PNG, or WEBP photo." },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "The photo is too large. Please use an image under 5 MB." },
        { status: 400 }
      );
    }

    const directory = path.join(process.cwd(), "public", "uploads", "menu");
    await fs.mkdir(directory, { recursive: true });

    const filename = `${Date.now()}-${randomUUID().slice(0, 8)}.${extension}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(directory, filename), bytes);

    return NextResponse.json({ url: `/uploads/menu/${filename}` });
  } catch {
    return NextResponse.json({ error: "The photo could not be uploaded." }, { status: 500 });
  }
}
