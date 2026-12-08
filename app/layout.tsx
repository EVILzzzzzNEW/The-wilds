import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'The Wilds',
  description: 'The Wilds: a 3D survival game for the browser, built with Babylon.js.',
  openGraph: {
    title: 'The Wilds',
    description: 'The Wilds: a 3D survival game for the browser, built with Babylon.js.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Wilds',
    description: 'The Wilds: a 3D survival game for the browser, built with Babylon.js.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
