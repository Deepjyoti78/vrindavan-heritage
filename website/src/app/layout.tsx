import type { Metadata, Viewport } from 'next';
import { project } from '@/content/project';
import './globals.css';
import './editorial.css';
import { SiteHeader } from '@/components/site-header';
import { Footer } from '@/components/editorial';

export const metadata: Metadata = {
  title: 'Vrindavan Heritage Tower | Vrindavan, India',
  description: project.description,
  robots: { index: false, follow: false }, // Development preview; revisit before launch.
};
export const viewport: Viewport = { themeColor: '#39372F' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Browser extensions can inject root attributes before React hydrates
  // (for example data-hammy-mounted). Limit suppression to this element;
  // hydration diagnostics remain enabled throughout the application below it.
  return <html lang="en" suppressHydrationWarning><body><SiteHeader/><main id="main-content" tabIndex={-1}>{children}</main><Footer/></body></html>;
}
