import "./globals.css";

/**
 * Pass-through root layout so `[locale]/layout.tsx` can own `<html lang>`.
 * Required for static export: crawlers must see the correct lang without JS.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
