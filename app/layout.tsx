import './globals.css';

export const metadata = {
  title: 'Daily Focus',
  description: 'My first mini app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className="text-slate-800 antialiased">{children}</body>
    </html>
  );
}
