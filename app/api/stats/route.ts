import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const file = path.join(process.cwd(), '.data', 'stats.json');

type Stats = { visits: number; likes: number };

async function read(): Promise<Stats> {
  try {
    const data = JSON.parse(await fs.readFile(file, 'utf8'));
    return { visits: Number(data.visits) || 0, likes: Number(data.likes) || 0 };
  } catch {
    return { visits: 0, likes: 0 };
  }
}

async function write(stats: Stats) {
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
