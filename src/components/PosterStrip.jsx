import Image from 'next/image';
import { posterList } from '@/data/content';

/** Two rows of small posters sliding sideways in opposite directions. Pure CSS, pauses on hover, stays calm under reduced motion. */
export default function PosterStrip() {
  const rowA = posterList.slice(0, 12);
  const rowB = posterList.slice(12);
  const row = (list, cls) => (
    <div className={`posters__row ${cls}`} aria-hidden="true">
      <ul className="posters__track">
        {[...list, ...list].map((id, i) => (
          <li key={`${id}-${i}`}>
            <Image src={`/images/posters/${id}.webp`} alt="" width={160} height={240} sizes="160px" loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="posters" role="group" aria-label="A sample of the movie and series posters in the VOD library">
      {row(rowA, 'posters__row--a')}
      {row(rowB, 'posters__row--b')}
    </div>
  );
}
