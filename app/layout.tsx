
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartConnect",
  description: "Connect students with companies and mentors",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
    <head>
      {/* Runtime Tailwind fallback for environments where PostCSS isn't compiling */}
      <script dangerouslySetInnerHTML={{ __html: `
        window.tailwind = window.tailwind || {};
        tailwind.config = {
          theme: {
            extend: { colors: {
              'westcliff-primary': '#1e40af',
              'westcliff-secondary': '#f59e0b',
              'westcliff-navy': '#0f172a'
            }}
          }
        };` }} />
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
