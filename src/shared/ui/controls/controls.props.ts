import type { PropsWithChildren } from 'react';

type Props = PropsWithChildren & {
  clickSource: string | undefined;
  label: string;
};

export type { Props };
