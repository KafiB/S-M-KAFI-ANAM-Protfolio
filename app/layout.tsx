import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SM Kafi Anam | Full Stack Developer",
  description:
    "SM Kafi Anam — Full Stack Developer (MERN Stack) & ML Engineer. Building modern web applications and intelligent systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="font-[family-name:var(--font-lato)] antialiased bg-[#111111]">
        {children}
      </body>
    </html>
  );
}