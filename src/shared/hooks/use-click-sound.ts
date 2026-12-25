'use client';

import { useContext } from 'react';

import { ClickSoundContext } from './click-sound.context';

const useClickSound = () => {
  const sound = useContext(ClickSoundContext);

  const playSound = () => {
    sound?.play();
  };

  return { isLoading: sound === undefined, playSound };
};

export { useClickSound };
