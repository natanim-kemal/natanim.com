import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { list, put } from '@vercel/blob';

export const dynamic = 'force-dynamic';

const key = 'visitor-stats.json';
const file = path.join(process.cwd(), '.data', 'stats.json');
const useBlob = Boolean(
  process.env.BLOB_READ_WRITE_TOKEN || (process.env.VERCEL && process.env.BLOB_STORE_ID)
);

type Stats = { visits: number; likes: number };

async function read(): Promise<Stats> {
  try {
    if (useBlob) {
      const { blobs } = await list({ prefix: key, limit: 1 });
      if (!blobs.length) return { visits: 0, likes: 0 };
      const res = await fetch(blobs[0].url, { cache: 'no-store' });
      const data = await res.json();
      return { visits: Number(data.visits) || 0, likes: Number(data.likes) || 0 };
    }
    const data = JSON.parse(await fs.readFile(file, 'utf8'));
    return { visits: Number(data.visits) || 0, likes: Number(data.likes) || 0 };
  } catch {
    return { visits: 0, likes: 0 };
  }
}

async function write(stats: Stats) {
  if (useBlob) {
    await put(key, JSON.stringify(stats), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 0,
    });
    return;
  }
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(stats));
}

export async function GET() {
  const stats = await read();
  stats.visits += 1;
  await write(stats);
  return NextResponse.json(stats);
}

export async function POST() {
  const stats = await read();
  stats.likes += 1;
  await write(stats);
  return NextResponse.json(stats);
}
