import React from 'react';

export const metadata = {
  title: 'Next Repo Template',
  description: 'Next.js + Conventional Commits + CI/CD',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
