import React, { FC } from 'react';
import Image from 'next/image';

import { fetchHero } from './fetchHero';

import classes from './HeroMedia.module.scss';

const FALLBACK = {
  image: '/photos/hero.webp',
  alt: 'Авторский букет из свежих цветов ручной сборки',
};

export const HeroMedia: FC = async () => {
  const hero = (await fetchHero()) ?? FALLBACK;

  return (
    <div className={classes.media}>
      <Image
        src={hero.image}
        alt={hero.alt}
        fill
        // Главный кадр первого экрана — грузим сразу, без ленивой загрузки.
        priority
        sizes="(max-width: 1023px) 100vw, 50vw"
        className={classes.image}
      />
    </div>
  );
};
