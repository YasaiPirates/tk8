'use client';

import Image from 'next/image';

interface CharacterImageProps {
  characterId: number;
  alt: string;
  className?: string;
}

export function CharacterImage({ characterId, alt, className }: CharacterImageProps) {
  return (
    <img
      src={`/images/chara/${characterId}.png`}
      alt={alt}
      className={className}
      onError={(e) => {
        e.currentTarget.src = "/images/chara/99.png"; // Placeholder image
      }}
    />
  );
}
