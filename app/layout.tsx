import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PulseTest — AI App Usability Testing Marketplace',
  description: 'Validate your AI-generated MVP before launch with guided usability testing, structured reports, and product-minded testers.',
  keywords: ['AI startup', 'usability testing', 'UX testing', 'MVP validation', 'waitlist'],
  openGraph: { title: 'PulseTest', description: 'Guided usability testing for AI apps before launch.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
