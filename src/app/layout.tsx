import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACELER AI OS",
  description: "Wspólny rdzeń AI dla aplikacji i urządzeń Aceler."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
