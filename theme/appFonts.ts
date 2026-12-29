import {Open_Sans as openSans} from 'next/font/google';
import localFont from 'next/font/local';

export const enlaceFemeninoFont = localFont({
  src: [
    {
      path: './fonts/CIBFontSans_Bold-Italic.otf',
      weight: '700',
      style: 'italic',
    },
    {
      path: './fonts/CIBFontSans_Bold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/CIBFontSans_Book-Italic.otf',
      weight: '200',
      style: 'italic',
    },
    {
      path: './fonts/CIBFontSans_Book.otf',
      weight: '200',
      style: 'normal',
    },
    {
      path: './fonts/CIBFontSans_Italic.otf',
      weight: '400',
      style: 'italic',
    },
    {
      path: './fonts/CIBFontSans_Light-Italic.otf',
      weight: '300',
      style: 'italic',
    },
    {
      path: './fonts/CIBFontSans_Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/CIBFontSans_Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/CIBFontSans_Thin-Italic.otf',
      weight: '100',
      style: 'italic',
    },
    {
      path: './fonts/CIBFontSans_Thin.otf',
      weight: '100',
      style: 'normal',
    },
  ],
  variable: '--font-enlace-femenino',
});

export const openSansFont = openSans({
  weight: ['300', '400', '600', '700'],
  style: ['normal'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-open-sans',
});
