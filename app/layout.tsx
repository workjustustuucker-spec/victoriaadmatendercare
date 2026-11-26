import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://victoriaadmatendercare.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Victoria Adma Tender Care LLC | Compassionate Home Care in New Jersey",
    template: "%s | Victoria Adma Tender Care LLC",
  },
  description: "Compassionate home care, skilled and non-skilled support, and healthcare staffing across New Jersey. Call Victoria Adma Tender Care LLC to discuss care options.",
  applicationName: "Victoria Adma Tender Care LLC",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Victoria Adma Tender Care LLC",
    title: "Care that feels like family. Support you can rely on.",
    description: "Home care and healthcare staffing services across New Jersey.",
    images: [{ url: "https://victoriaadmatendercare.com/_assets/media/826bd4bc65ad093417807da8c6bdab21.jpg", width: 1200, height: 630, alt: "Caregiver support for older adults" }],
  },
  twitter: { card: "summary_large_image", title: "Victoria Adma Tender Care LLC", description: "Compassionate home care and healthcare staffing across New Jersey." },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f8f7f3" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
