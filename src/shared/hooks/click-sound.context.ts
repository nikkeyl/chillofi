'use client';

import type { Howl } from 'howler';
import { createContext } from 'react';

// Undefined while loading, null when the optional effect is unavailable.
const ClickSoundContext = createContext<Howl | null | undefined>(null);

export { ClickSoundContext };
