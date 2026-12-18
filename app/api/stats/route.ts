import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse, type NextRequest } from 'next/server';
import { list, put } from '@vercel/blob';

export const dynamic = 'force-dynamic';

type Stats = { visits: number; likes: number };

const legacyKey = 'visitor-stats.json';
const keys: Record<keyof Stats, string> = { visits: 'visits.json', likes: 'likes.json' };
const dataDir = path.join(process.cwd(), '.data');
const useBlob = Boolean(
  process.env.BLOB_READ_WRITE_TOKEN || (process.env.VERCEL && process.env.BLOB_STORE_ID)
);

const num = (value: unknown) => Number(value) || 0;

async function readLegacy(): Promise<Stats | null> {
  try {
    if (useBlob) {
      const { blobs } = await list({ prefix: legacyKey, limit: 1 });
      if (!blobs.length) return null;
      const res = await fetch(blobs[0].url, { cache: 'no-store' });
      const data = await res.json();
      return { visits: num(data.visits), likes: num(data.likes) };
    }
    const data = JSON.parse(await fs.readFile(path.join(dataDir, 'stats.json'), 'utf8'));
    return { visits: num(data.visits), likes: num(data.likes) };
  } catch {
    return null;
  }
}

async function read(counter: keyof Stats): Promise<number> {
  try {
    if (useBlob) {
      const { blobs } = await list({ prefix: keys[counter], limit: 1 });
      if (blobs.length) {
        const res = await fetch(blobs[0].url, { cache: 'no-store' });
        return num((await res.json()).value);
      }
    } else {
      const data = JSON.parse(await fs.readFile(path.join(dataDir, `${counter}.json`), 'utf8'));
      return num(data.value);
    }
  } catch {
    return (await readLegacy())?.[counter] ?? 0;
  }
  return (await readLegacy())?.[counter] ?? 0;
}

async function write(counter: keyof Stats, value: number) {
  if (useBlob) {
    await put(keys[counter], JSON.stringify({ value }), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 0,
    });
    return;
  }
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(path.join(dataDir, `${counter}.json`), JSON.stringify({ value }));
}

const DAY = 60 * 60 * 24;

const recent = (stamp: string | undefined) =>
  Number(stamp) > 0 && Date.now() - Number(stamp) < DAY * 1000;

export async function GET(request: NextRequest) {
  const likes = await read('likes');
  if (recent(request.cookies.get('visit')?.value)) {
    return NextResponse.json({ visits: await read('visits'), likes });
  }
  const visits = (await read('visits')) + 1;
  await write('visits', visits);
  const res = NextResponse.json({ visits, likes });
  res.cookies.set('visit', String(Date.now()), {
    maxAge: DAY,
    path: '/',
    sameSite: 'lax',
    httpOnly: true,
  });
  return res;
}

export async function POST(request: NextRequest) {
  const visits = await read('visits');
  if (request.cookies.get('liked')?.value === '1') {
    return NextResponse.json({ visits, likes: await read('likes') });
  }
  const likes = (await read('likes')) + 1;
  await write('likes', likes);
  const res = NextResponse.json({ visits, likes });
  res.cookies.set('liked', '1', {
    maxAge: DAY * 365,
    path: '/',
    sameSite: 'lax',
    httpOnly: true,
  });
  return res;
}
