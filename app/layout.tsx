import type { Metadata } from "next";
import "./globals.css";
import { AppContextProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: "Manajemen Siswa - SMKN 2 MALANG",
  description: "Aplikasi Manajemen Siswa dan Pelanggaran",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50">
        <AppContextProvider>
          {children}
        </AppContextProvider>
      </body>
    </html>
  );
}
