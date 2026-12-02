import type { Metadata } from "next";
import { Jost } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Nick Holywell-Walker | Composer",
  description:
    "Nick Holywell-Walker, composer for television drama, documentary and commercials.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${jost.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#f4f4f3] font-sans font-light tracking-[-0.015em] text-[#1c1c1c]">
        <Nav />
        {children}
      </body>
    </html>
  );
}
