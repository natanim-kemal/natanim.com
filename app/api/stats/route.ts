import { getRedis } from '@/lib/redis';
import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse, type NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

type Counter = 'visits' | 'likes';

const DAY = 60 * 60 * 24;

const redisKey: Record<Counter, string> = {
  visits: 'stats:visits',
  likes: 'stats:likes',
};

const dataDir = path.join(process.cwd(), '.data');
const localPath = (c: Counter) => path.join(dataDir, `${c}.json`);

const num = (value: unknown) => Number(value) || 0;

const redis = getRedis();

const recent = (stamp: string | undefined) =>
  Number(stamp) > 0 && Date.now() - Number(stamp) < DAY * 1000;

async function redisRead(c: Counter): Promise<number> {
  if (!redis) return localRead(c);
  const raw = await redis.get(redisKey[c]);
  return num(raw);
}

async function redisIncr(c: Counter): Promise<number> {
  if (!redis) return localIncr(c);
  return Number(await redis.incr(redisKey[c]));
}

async function localRead(c: Counter): Promise<number> {
  try {
    const data = JSON.parse(await fs.readFile(localPath(c), 'utf8'));
    return num(data.value);
  } catch {
    return 0;
  }
}

async function localIncr(c: Counter): Promise<number> {
  await fs.mkdir(dataDir, { recursive: true });
  const current = await localRead(c);
  const next = current + 1;
  await fs.writeFile(localPath(c), JSON.stringify({ value: next }));
  return next;
}

export async function GET(request: NextRequest) {
  const likes = await redisRead('likes');

  if (recent(request.cookies.get('visit')?.value)) {
    const visits = await redisRead('visits');
    return NextResponse.json({ visits, likes });
  }

  const visits = await redisIncr('visits');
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
  const visits = await redisRead('visits');

  if (request.cookies.get('liked')?.value === '1') {
    const likes = await redisRead('likes');
    return NextResponse.json({ visits, likes });
  }

  const likes = await redisIncr('likes');
  const res = NextResponse.json({ visits, likes });
  res.cookies.set('liked', '1', {
    maxAge: DAY * 365,
    path: '/',
    sameSite: 'lax',
    httpOnly: true,
  });
  return res;
}
