import {Metadata} from 'next';
import {openSansFont, enlaceFemeninoFont} from '@/theme/appFonts';

import '@/theme/globals.css';

export const metadata: Metadata = {
  title: 'My Page Title',
  description: 'My page description',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es">
      <body
        className={`${enlaceFemeninoFont.variable} ${openSansFont.variable}`}
        aria-label="body-document"
      >
        {children}
      </body>
    </html>
  );
}
