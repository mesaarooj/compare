import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import './globals.css';

import { AIChatPanel } from '@/components/ai/ai-chat-panel';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { getSession } from '@/lib/auth/session';
import { navigationService } from '@/lib/services/navigation.service';
import { siteConfig } from '@/lib/utils/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [navigation, footer, session] = await Promise.all([
    navigationService.getNavigation(),
    navigationService.getFooter(),
    getSession(),
  ]);

  return (
    <html lang="en">
      <body className="antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <Header navigation={navigation} session={session} />
        <div id="content">{children}</div>
        <Footer footer={footer} />
        <AIChatPanel />
      </body>
    </html>
  );
}
