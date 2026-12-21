import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function Custom404() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center p-4">
      <h1 className="text-4xl font-bold text-error">404 - Page Not Found</h1>
    </div>
  );
}
