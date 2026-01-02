import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Saikalyan Bursu | MERN Stack Developer",
  description: "A motivated MERN Stack Developer with expertise in React.js, Node.js, Express.js, and MongoDB. Building responsive web applications with modern technologies.",
  keywords: ["MERN Stack", "React.js", "Node.js", "MongoDB", "Web Developer", "Saikalyan", "Hyderabad"],
  authors: [{ name: "Saikalyan Bursu" }],
  openGraph: {
    title: "Saikalyan Bursu | MERN Stack Developer",
    description: "A motivated MERN Stack Developer with expertise in React.js, Node.js, Express.js, and MongoDB.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#050510" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${outfit.variable} ${jetbrainsMono.variable} antialiased bg-[#050510] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
