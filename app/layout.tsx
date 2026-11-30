import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Michael Schmitt — Senior Full-Stack & System Engineer',
  description: 'Senior full-stack and system engineer building thoughtful products across web, AI, mobile, and cloud.',
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/favicon.png' }],
  },
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
