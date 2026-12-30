import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "হোম | বাংলাদেশ জাতীয় তথ্য বাতায়ন",
  description:
    "বাংলাদেশ জাতীয় তথ্য বাতায়ন - Government of the People's Republic of Bangladesh",
  icons: {
    icon: [
      { url: "/images/site/favicon.ico", type: "image/x-icon" },
      { url: "/images/site/favicon.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
