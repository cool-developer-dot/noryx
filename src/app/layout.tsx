import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

/* One family, two weights: Regular (body) and Bold (headlines, buttons, key labels). */
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const TITLE = "NORYX: Your Personal AI Engine for Work and Every App";
const DESCRIPTION =
  "NORYX is your personal AI engine. It learns how you work, then does it: answers, messages, tasks and automations in Gmail, Slack, Trello and WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL("https://heynoryx.com"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", siteName: "NORYX", url: "/" },
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#f2ece2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
