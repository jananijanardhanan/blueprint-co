import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

// Barlow Condensed looks a lot like the lettering on old technical drawings
const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});
const body = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blueprint Co. | Plan, design and build for small teams",
  description:
    "Blueprint Co. is a small Chennai team that plans, designs and builds websites and apps: wireframes, design systems, web development and audits.",
  openGraph: {
    title: "Blueprint Co.",
    description: "Plan, design and build for small teams.",
    type: "website",
  },
};

// Sets the theme before the page paints, otherwise dark-mode users get a white flash
const themeScript = `
try {
  var saved = localStorage.getItem('theme');
  var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', dark);
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
