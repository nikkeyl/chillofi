'use client';

import { Howl } from 'howler';
import { useEffect, useState } from 'react';

import { ClickSoundContext } from '@/hooks/click-sound.context';

import style from './controls.module.scss';
import type { Props } from './controls.props';

const Controls = (props: Props) => {
  const { children, clickSource, label } = props;

  const [sound, setSound] = useState<Howl | null>();

  useEffect(() => {
    const effect = clickSource
      ? new Howl({ src: [clickSource], format: 'aac' })
      : null;

    setSound(effect);

    return () => {
      effect?.unload();
    };
  }, [clickSource]);

  return (
    <footer aria-label={label} className={style.wrapper}>
      <ClickSoundContext.Provider value={sound}>
        {children}
      </ClickSoundContext.Provider>
    </footer>
  );
};

export { Controls };
