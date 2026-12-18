'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

type Stats = { visits: number; likes: number };

export default function Stats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    setLiked(localStorage.getItem('liked') === '1');
    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setStats(data))
      .catch(() => {});
  }, []);

  const like = () => {
    if (liked) return;
    setLiked(true);
    localStorage.setItem('liked', '1');
    setStats((prev) => (prev ? { ...prev, likes: prev.likes + 1 } : prev));
    fetch('/api/stats', { method: 'POST' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setStats((prev) => (prev ? { ...prev, likes: data.likes } : data)))
      .catch(() => {});
  };

  if (!stats) return null;

  return (
    <>
      <span className="whitespace-nowrap tabular-nums">Visitor: {stats.visits}</span>
      <button
        type="button"
        onClick={like}
        data-ruido="toggle"
        aria-label={liked ? `Liked, ${stats.likes} likes` : `Like this site, ${stats.likes} likes`}
        aria-pressed={liked}
        className="group hover:text-foreground inline-flex items-center gap-1 tabular-nums transition-colors"
      >
        <Heart
          className={`size-3.5 transition-transform group-active:scale-90 ${
            liked ? 'fill-[#e5484d] text-[#e5484d]' : ''
          }`}
        />
        {stats.likes}
      </button>
    </>
  );
}
