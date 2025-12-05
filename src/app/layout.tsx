import Header from "@/components/Header";
import Footer from "@/components/Footer";

import "@/app/globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0d0d0f] text-white font-sans">
        <Header/>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
