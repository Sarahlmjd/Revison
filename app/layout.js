import "./globals.css";
import RegisterSW from "./register-sw";

export const metadata = {
  title: "Mon plan de révision",
  description: "Planning de révision adaptatif : matières, chapitres, répétition espacée.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Révisions", statusBarStyle: "black-translucent" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#141012",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preload" href="/fonts/unbounded.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
