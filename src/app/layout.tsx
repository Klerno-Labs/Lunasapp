import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import GlobalHeader from "@/components/GlobalHeader";

export const metadata: Metadata = {
  title: "BrightWorld 3D",
  description: "A playful 3D learning world for kids 3–13.",
};

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-nunito",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} font-sans bg-[#FFF9E6] text-midnight`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <GlobalHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
