import {Metadata} from 'next';
import {openSansFont, enlaceFemeninoFont} from '@/theme/appFonts';
import {StoreProviders} from '@/redux/store/provider';

import '@/theme/globals.css';

export const metadata: Metadata = {
  title: 'Enlace Femenino',
  description: 'Asistente y gestión financiera para emprendedoras',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es">
      <body
        className={`${enlaceFemeninoFont.variable} ${openSansFont.variable}`}
        aria-label="body-document"
      >
       <StoreProviders>{children}</StoreProviders>
      </body>
    </html>
  );
}
