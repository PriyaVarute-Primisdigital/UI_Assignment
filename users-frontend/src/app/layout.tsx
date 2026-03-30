import type { Metadata } from 'next';
import EmotionRegistry from '@/components/ui/EmotionRegistry';
import AppThemeProvider from '@/components/ui/AppThemeProvider';
import { UsersProvider } from '@/context/UsersContext';

export const metadata: Metadata = {
  title: 'User Management',
  description: 'User management dashboard',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <EmotionRegistry>
          <AppThemeProvider>
            <UsersProvider>
              {children}
            </UsersProvider>
          </AppThemeProvider>
        </EmotionRegistry>
      </body>
    </html>
  );
}