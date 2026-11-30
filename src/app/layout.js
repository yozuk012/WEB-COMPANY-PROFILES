import './globals.css';
import { Plus_Jakarta_Sans, IBM_Plex_Sans } from 'next/font/google';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex',
});

export const metadata = {
  title: 'NBE Global | Indonesian Coconut & Spice Manufacturer',
  description: 'NBE Global is an Indonesian manufacturer and exporter of premium coconut and spice derivatives for international buyers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${plusJakarta.variable} ${ibmPlex.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}