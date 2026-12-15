import type { Metadata } from "next";
import type { ReactNode } from "react";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  // TODO: the WordPress <title> came from Settings > General (not in the theme files). Edit as needed.
  title: "Ashishya Barik | Sr. Software Engineer & Full-Stack Developer",
  description:
    "Portfolio of Ashishya Barik, Sr. Software Engineer and Full-Stack Developer from Bhubaneswar, Odisha, India - WordPress, Next.js, Laravel and PHP.",
  authors: [{ name: "Ashishya Barik" }],
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme forces dark mode (js/theme-mode.js), so the `dark` class is set statically.
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Original theme stylesheets, served untouched from /public/css */}
        <link rel="stylesheet" href="/css/fontAwesome5Pro.css" />
        <link rel="stylesheet" href="/css/cdheadline.css" />
        <link rel="stylesheet" href="/css/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/css/style.min.css" />
        <link rel="stylesheet" href="/css/custom.css" />
      </head>
      <body className="relative custom_cursor">
        <CustomCursor />
        <Preloader />
        {children}
      </body>
    </html>
  );
}