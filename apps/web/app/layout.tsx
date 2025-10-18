import { Red_Hat_Mono, Instrument_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import "@workspace/ui/globals.css";


const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: "400", 
  variable: "--font-mono", 
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-sans",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${instrumentSans.variable} ${redHatMono.variable} font-mono antialiased `}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}