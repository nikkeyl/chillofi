'use client';

import { Howl } from 'howler';
import { useEffect, useState } from 'react';

import { ClickSoundContext } from '@/hooks/click-sound.context';

import style from './controls.module.scss';
import type { Props } from './controls.props';

const Controls = (props: Props) => {
  const { children, label } = props;

  const [sound, setSound] = useState<Howl | null>();

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let effect: Howl | undefined;

    const loadSound = async () => {
      try {
        const response = await fetch('/api/get-sounds', { signal });

        if (!response.ok) {
          throw new Error(`Could not load sounds: ${response.status}`);
        }

        const sounds: unknown = await response.json();
        const source = Array.isArray(sounds) && sounds[0];

        if (signal.aborted) return;

        if (typeof source === 'string' && source) {
          effect = new Howl({ src: [source], format: 'aac' });
        }

        setSound(effect ?? null);
      } catch (error) {
        if (signal.aborted) return;

        console.error(error);
        setSound(null);
      }
    };

    loadSound();

    return () => {
      controller.abort();
      effect?.unload();
    };
  }, []);

  return (
    <footer aria-label={label} className={style.wrapper}>
      <ClickSoundContext.Provider value={sound}>
        {children}
      </ClickSoundContext.Provider>
    </footer>
  );
};

export { Controls };
