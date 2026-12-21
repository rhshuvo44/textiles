import AOSComponent from "@/components/UI/AOSComponent";
import Footer from "@/components/UI/Footer";
import Navbar from "@/components/UI/Navbar";
import JsonLd from "@/components/seo/JsonLd";
import { montserrat, playfair, rubik } from "@/config/fonts";
import {
  baseMetadata,
  organizationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import type { Metadata, Viewport } from "next";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";

export const metadata: Metadata = baseMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const stored = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const theme = stored || (prefersDark ? 'dark' : 'light');
                document.documentElement.setAttribute('data-theme', theme);
                document.documentElement.style.colorScheme = theme;
              })();
            `,
          }}
        />
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: `[data-aos]{opacity:1!important;transform:none!important;transition:none!important}`,
            }}
          />
        </noscript>
      </head>
      <body
        className={`${rubik.variable} ${montserrat.variable} ${playfair.variable} antialiased bg-base-100 text-base-content transition-colors duration-300`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-primary-strong focus:px-4 focus:py-2 focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <AOSComponent />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {children}

          <ToastContainer />
        </main>
        <Footer />
      </body>
    </html>
  );
}
