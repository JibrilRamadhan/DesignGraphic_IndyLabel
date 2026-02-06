import type { Metadata } from "next";
import "./globals.css";
import { inter, playfair } from "./font";
import LayoutUI from "@/app/component/layout/LayoutUI";
import TransitionProvider from "@/app/component/transition-provider";
import "aos/dist/aos.css";
import AuthProvider from "./component/AuthProvider"; 

export const metadata: Metadata = {
  title: "Design Website",
  description: "By Pangeran",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <AuthProvider>
      <body
        className={`
          bg-black 
          text-white 
          no-scrollbar
          ${inter.className}
        `}
      >
          <LayoutUI>
            <TransitionProvider>{children}</TransitionProvider>
          </LayoutUI>
      </body>
    </AuthProvider>
    </html>
  );
}
