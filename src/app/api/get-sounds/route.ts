import { NextResponse } from 'next/server';

import { getAudioFiles } from '@/config/get-audio-files';

const GET = async () => {
  try {
    return NextResponse.json(await getAudioFiles('effects'));
  } catch {
    return NextResponse.json(
      { error: 'Could not get sound files' },
      { status: 500 },
    );
  }
};

export { GET };
