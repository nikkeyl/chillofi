import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

const getAudioFiles = async (folder: 'effects' | 'music') => {
  const files = await readdir(join(process.cwd(), 'public/audio', folder));

  return files.map((file) => `/audio/${folder}/${file}`);
};

export { getAudioFiles };
