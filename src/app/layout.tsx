import '@/styles/app.scss';

import { getLocale } from 'next-intl/server';
import type { PropsWithChildren } from 'react';

const RootLayout = async (props: PropsWithChildren) => {
  const { children } = props;

  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
};

export { metadata, viewport } from '@/config/metadata';
export default RootLayout;
