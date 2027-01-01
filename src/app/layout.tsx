import type { Metadata } from "next";
import "./globals.css";
import { FloatingSocials } from "@/components/FloatingSocials";

export const metadata: Metadata = {
  title: "TR Associates | Premier HR Consultancy & Workforce Solutions",
  description:
    "Premier HR Consultancy in Kerala delivering strategic recruitment, talent acquisition, and workforce solutions, alongside travel, education guidance, and document attestation.",
  icons: {
    icon: "/images/tr-logo.png",
    apple: "/images/tr-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <FloatingSocials />
      </body>
    </html>
  );
}
