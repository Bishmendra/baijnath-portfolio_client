import "./globals.css";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { VideoProvider } from "@/components/VideoModal";
import { profile } from "@/data/profileData";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: `${profile.name} | Public Health, Ayurveda & Yoga`,
  description: profile.vision,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <VideoProvider>{children}</VideoProvider>
      </body>
    </html>
  );
}
