import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Dulcería Toddie | Alfajores, dulces y eventos en Dolores";
const description =
  "Dulcería Toddie: alfajores, medialunas, scones y propuestas dulces para pedidos, regalos, ferias y eventos en Dolores y la zona.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dulceriatoddie.com.ar"),
  title,
  description,
  applicationName: "Dulcería Toddie",
  keywords: [
    "dulcería en Dolores",
    "alfajores artesanales",
    "scones",
    "mesas dulces",
    "regalos dulces",
    "eventos en Dolores",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: "Dulcería Toddie",
    title,
    description,
    images: [
      {
        url: "/og.png",
        width: 1729,
        height: 910,
        alt: "Dulcería Toddie — cosas ricas hechas en Dolores",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f0e3",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
