import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/800.css";
import "./globals.css";

export const metadata = {
  title: { default: "Happy Prime Store", template: "%s | Happy Prime Store" },
  description: "Useful products for home, tech, fitness, outdoors and everyday life.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
